/**
 * USGS Elevation Point Query Service
 * https://epqs.nationalmap.gov/v1/
 *
 * Free, no API key required. Covers the contiguous United States.
 */

const USGS_EPQS_BASE = 'https://epqs.nationalmap.gov/v1/json';

// Degrees of latitude/longitude that equal ~100 meters at mid-latitudes
const OFFSET_LAT = 0.0009; // ~100m N/S
const OFFSET_LNG = 0.0013; // ~100m E/W at ~45° latitude

async function queryElevation(lat: number, lng: number): Promise<number> {
  const url = `${USGS_EPQS_BASE}?x=${lng}&y=${lat}&wkid=4326&units=Feet&includeDate=false`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`USGS elevation query failed: ${res.status}`);
  const data = await res.json();
  const value = parseFloat(data.value);
  if (isNaN(value)) throw new Error('Invalid elevation response from USGS');
  return value;
}

export interface ElevationSample {
  center: number;
  north: number;
  south: number;
  east: number;
  west: number;
}

/**
 * Query elevation at a center point plus 4 cardinal offsets (~100m each).
 * Used to calculate slope and aspect.
 */
export async function sampleElevationGrid(
  lat: number,
  lng: number,
): Promise<ElevationSample> {
  const [center, north, south, east, west] = await Promise.all([
    queryElevation(lat, lng),
    queryElevation(lat + OFFSET_LAT, lng),
    queryElevation(lat - OFFSET_LAT, lng),
    queryElevation(lat, lng + OFFSET_LNG),
    queryElevation(lat, lng - OFFSET_LNG),
  ]);
  return { center, north, south, east, west };
}

/**
 * Calculate slope in degrees from a 5-point elevation grid.
 * Uses the 8-neighbor finite difference method (simplified 4-point version).
 * Distance for each offset is ~100 meters.
 */
export function calculateSlope(sample: ElevationSample): number {
  const DIST_METERS = 100;
  // Feet to meters conversion
  const toM = (ft: number) => ft * 0.3048;

  const dz_dx = (toM(sample.east) - toM(sample.west)) / (2 * DIST_METERS);
  const dz_dy = (toM(sample.north) - toM(sample.south)) / (2 * DIST_METERS);

  const slopeRad = Math.atan(Math.sqrt(dz_dx ** 2 + dz_dy ** 2));
  return slopeRad * (180 / Math.PI);
}

/**
 * Calculate aspect in degrees (0 = North, 90 = East, 180 = South, 270 = West).
 * Returns the direction the slope faces (downhill direction).
 */
export function calculateAspect(sample: ElevationSample): number {
  const dz_dx = sample.east - sample.west;
  const dz_dy = sample.north - sample.south;

  // atan2 gives angle from East; we convert to compass bearing
  let aspect = Math.atan2(dz_dx, dz_dy) * (180 / Math.PI);

  // atan2 gives the uphill direction — we want downhill (aspect)
  aspect = (aspect + 180) % 360;
  if (aspect < 0) aspect += 360;

  return aspect;
}

/**
 * Convert aspect degrees to a compass direction string.
 */
export function aspectToDirection(degrees: number): string {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const index = Math.round(degrees / 45) % 8;
  return dirs[index];
}
