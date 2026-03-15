/**
 * National Land Cover Database (NLCD) via MRLC ArcGIS REST service
 * https://www.mrlc.gov/
 *
 * NLCD 2019 Land Cover – Coterminous United States
 * No API key required.
 */

import { NLCD_CLASSES, type LandcoverType } from '../types/terrain';

const NLCD_IDENTIFY_URL =
  'https://www.mrlc.gov/arcgis/rest/services/LandCover/NLCD_2019_Land_Cover_L48/MapServer/identify';

export interface NLCDResult {
  classValue: number;
  landcover: LandcoverType;
  label: string;
}

/**
 * Query NLCD landcover class for a lat/lng coordinate.
 * Falls back to an elevation-based estimate if the API call fails.
 */
export async function queryLandcover(
  lat: number,
  lng: number,
  elevationFt?: number,
): Promise<NLCDResult> {
  try {
    const tolerance = 3;
    const halfDeg = 0.05;
    const params = new URLSearchParams({
      geometry: `${lng},${lat}`,
      geometryType: 'esriGeometryPoint',
      sr: '4326',
      layers: 'all',
      tolerance: String(tolerance),
      mapExtent: `${lng - halfDeg},${lat - halfDeg},${lng + halfDeg},${lat + halfDeg}`,
      imageDisplay: '100,100,96',
      returnGeometry: 'false',
      f: 'json',
    });

    const res = await fetch(`${NLCD_IDENTIFY_URL}?${params.toString()}`);
    if (!res.ok) throw new Error(`NLCD request failed: ${res.status}`);

    const data = await res.json();
    if (data.results && data.results.length > 0) {
      const pixel = data.results[0]?.attributes?.['Pixel Value'];
      const classValue = parseInt(pixel, 10);
      if (!isNaN(classValue) && NLCD_CLASSES[classValue]) {
        return {
          classValue,
          landcover: NLCD_CLASSES[classValue].type,
          label: NLCD_CLASSES[classValue].label,
        };
      }
    }
  } catch (_err) {
    // Fall through to elevation-based estimate
  }

  return estimateLandcoverByElevation(elevationFt ?? 0);
}

/**
 * Rough elevation-based landcover estimate for Montana/northern Rockies.
 * Used as a fallback when the NLCD API is unavailable.
 */
function estimateLandcoverByElevation(elevationFt: number): NLCDResult {
  if (elevationFt > 11000) {
    return { classValue: 31, landcover: 'barren', label: 'Barren / Rock (estimated)' };
  }
  if (elevationFt > 9000) {
    return { classValue: 71, landcover: 'grassland', label: 'Alpine Grassland (estimated)' };
  }
  if (elevationFt > 6500) {
    return { classValue: 42, landcover: 'evergreen-forest', label: 'Evergreen Forest (estimated)' };
  }
  if (elevationFt > 5000) {
    return { classValue: 43, landcover: 'mixed-forest', label: 'Mixed Forest (estimated)' };
  }
  if (elevationFt > 3500) {
    return { classValue: 52, landcover: 'shrub-scrub', label: 'Shrub / Scrub (estimated)' };
  }
  return { classValue: 71, landcover: 'grassland', label: 'Grassland (estimated)' };
}
