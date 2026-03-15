/**
 * Terrain analysis and habitat scoring engine.
 *
 * Each species has weighted scoring across four factors:
 *   elevation, slope, aspect, vegetation
 * Weights are defined in constants/species.ts.
 */

import { SPECIES_CONFIGS } from '../constants/species';
import type { Species } from '../types/hunting';
import type { HabitatScore, ScoreFactor, TerrainPoint } from '../types/terrain';
import {
  aspectToDirection,
  calculateAspect,
  calculateSlope,
  sampleElevationGrid,
} from './usgs-elevation';
import { queryLandcover } from './nlcd';

/** Fetch all terrain data for a lat/lng point. */
export async function fetchTerrainData(lat: number, lng: number): Promise<TerrainPoint> {
  const [elevGrid, landcoverResult] = await Promise.all([
    sampleElevationGrid(lat, lng),
    queryLandcover(lat, lng),
  ]);

  const elevation = elevGrid.center;
  const slope = calculateSlope(elevGrid);
  const aspect = calculateAspect(elevGrid);
  const aspectDirection = aspectToDirection(aspect);

  return {
    lat,
    lng,
    elevation,
    slope,
    aspect,
    aspectDirection,
    landcover: landcoverResult.landcover,
    landcoverLabel: landcoverResult.label,
  };
}

// ── Scoring helpers ──────────────────────────────────────────────────────────

function scoreElevation(elevFt: number, species: Species): ScoreFactor {
  const cfg = SPECIES_CONFIGS[species];
  const { min, max, optimal } = cfg.elevationRange;

  let pct = 0;
  if (elevFt >= optimal.min && elevFt <= optimal.max) {
    pct = 100;
  } else if (elevFt >= min && elevFt < optimal.min) {
    pct = 60 + 40 * ((elevFt - min) / (optimal.min - min));
  } else if (elevFt > optimal.max && elevFt <= max) {
    pct = 60 + 40 * ((max - elevFt) / (max - optimal.max));
  } else {
    // Outside total range — score drops off sharply
    const overshoot = elevFt > max ? elevFt - max : min - elevFt;
    pct = Math.max(0, 30 - overshoot / 200);
  }

  pct = Math.min(100, Math.max(0, pct));

  let description: string;
  let quality: ScoreFactor['quality'];
  if (pct >= 80) {
    description = `${elevFt.toLocaleString()} ft — ideal range for ${cfg.name}`;
    quality = 'excellent';
  } else if (pct >= 60) {
    description = `${elevFt.toLocaleString()} ft — acceptable elevation`;
    quality = 'good';
  } else if (pct >= 35) {
    description = `${elevFt.toLocaleString()} ft — marginal elevation`;
    quality = 'fair';
  } else {
    description = `${elevFt.toLocaleString()} ft — outside preferred range (${optimal.min.toLocaleString()}–${optimal.max.toLocaleString()} ft)`;
    quality = 'poor';
  }

  return { score: pct, maxScore: 100, percentage: pct, label: 'Elevation', description, icon: '⛰️', quality };
}

function scoreSlope(slopeDeg: number, species: Species): ScoreFactor {
  const cfg = SPECIES_CONFIGS[species];
  const { min, max, optimal } = cfg.slopeRange;

  let pct = 0;
  if (slopeDeg >= optimal.min && slopeDeg <= optimal.max) {
    pct = 100;
  } else if (slopeDeg >= min && slopeDeg < optimal.min) {
    pct = 50 + 50 * ((slopeDeg - min) / (optimal.min - min || 1));
  } else if (slopeDeg > optimal.max && slopeDeg <= max) {
    pct = 50 + 50 * ((max - slopeDeg) / (max - optimal.max || 1));
  } else {
    pct = Math.max(0, 20 - Math.abs(slopeDeg - (optimal.min + optimal.max) / 2) / 5);
  }

  pct = Math.min(100, Math.max(0, pct));

  const slopeLabel =
    slopeDeg < 5 ? 'flat' : slopeDeg < 15 ? 'gentle' : slopeDeg < 30 ? 'moderate' : slopeDeg < 45 ? 'steep' : 'very steep';

  let quality: ScoreFactor['quality'];
  if (pct >= 80) quality = 'excellent';
  else if (pct >= 60) quality = 'good';
  else if (pct >= 35) quality = 'fair';
  else quality = 'poor';

  return {
    score: pct,
    maxScore: 100,
    percentage: pct,
    label: 'Slope',
    description: `${slopeDeg.toFixed(1)}° — ${slopeLabel} terrain`,
    icon: '📐',
    quality,
  };
}

function scoreAspect(aspectDeg: number, species: Species): ScoreFactor {
  const cfg = SPECIES_CONFIGS[species];
  const preferredAspects = cfg.preferredAspectDegrees;

  // Find the minimum angular distance to any preferred aspect
  let minDist = 360;
  for (const preferred of preferredAspects) {
    const diff = Math.abs(aspectDeg - preferred);
    const dist = Math.min(diff, 360 - diff);
    if (dist < minDist) minDist = dist;
  }

  // Score falls off with angular distance from preferred aspects
  let pct: number;
  if (minDist <= 22.5) pct = 100;
  else if (minDist <= 45) pct = 80;
  else if (minDist <= 90) pct = 50;
  else if (minDist <= 135) pct = 25;
  else pct = 10;

  let quality: ScoreFactor['quality'];
  if (pct >= 80) quality = 'excellent';
  else if (pct >= 60) quality = 'good';
  else if (pct >= 35) quality = 'fair';
  else quality = 'poor';

  const direction = aspectToDirection(aspectDeg);
  const preferred = preferredAspects.map((a) => aspectToDirection(a)).join(', ');

  return {
    score: pct,
    maxScore: 100,
    percentage: pct,
    label: 'Aspect',
    description: `${direction}-facing slope (${aspectDeg.toFixed(0)}°) — prefers ${preferred}`,
    icon: '🧭',
    quality,
  };
}

function scoreVegetation(
  landcover: TerrainPoint['landcover'],
  species: Species,
): ScoreFactor {
  const cfg = SPECIES_CONFIGS[species];
  const preferred = cfg.preferredVegetation;

  const index = preferred.indexOf(landcover as typeof preferred[number]);
  let pct: number;
  if (index === 0) pct = 100;
  else if (index === 1) pct = 85;
  else if (index === 2) pct = 65;
  else if (index === 3) pct = 45;
  else if (landcover === 'developed' || landcover === 'crops') pct = 5;
  else pct = 25;

  let quality: ScoreFactor['quality'];
  if (pct >= 80) quality = 'excellent';
  else if (pct >= 60) quality = 'good';
  else if (pct >= 35) quality = 'fair';
  else quality = 'poor';

  return {
    score: pct,
    maxScore: 100,
    percentage: pct,
    label: 'Vegetation',
    description: `${landcover.replace(/-/g, ' ')}`,
    icon: '🌲',
    quality,
  };
}

function gradeFromScore(score: number): HabitatScore['grade'] {
  if (score >= 95) return 'A+';
  if (score >= 90) return 'A';
  if (score >= 85) return 'A-';
  if (score >= 80) return 'B+';
  if (score >= 75) return 'B';
  if (score >= 70) return 'B-';
  if (score >= 65) return 'C+';
  if (score >= 58) return 'C';
  if (score >= 50) return 'C-';
  if (score >= 40) return 'D';
  return 'F';
}

function buildTips(
  factors: HabitatScore['factors'],
  species: Species,
  terrain: TerrainPoint,
): string[] {
  const cfg = SPECIES_CONFIGS[species];
  const tips: string[] = [];

  if (factors.elevation.quality === 'poor') {
    tips.push(
      `Move to ${terrain.elevation < cfg.elevationRange.optimal.min ? 'higher' : 'lower'} elevation — ${cfg.name} prefer ${cfg.elevationRange.optimal.min.toLocaleString()}–${cfg.elevationRange.optimal.max.toLocaleString()} ft`,
    );
  }
  if (factors.slope.quality === 'poor') {
    tips.push(
      `Seek ${cfg.slopeRange.optimal.min}–${cfg.slopeRange.optimal.max}° slopes — this terrain is too ${terrain.slope < cfg.slopeRange.optimal.min ? 'flat' : 'steep'} for prime habitat`,
    );
  }
  if (factors.aspect.quality === 'poor' || factors.aspect.quality === 'fair') {
    const preferredDirs = cfg.preferredAspectDegrees.map((a) => aspectToDirection(a)).join(', ');
    tips.push(`Look for ${preferredDirs}-facing slopes for better ${cfg.name} habitat`);
  }
  if (factors.vegetation.quality === 'poor') {
    const veg = cfg.preferredVegetation.slice(0, 2).map((v) => v.replace(/-/g, ' ')).join(' or ');
    tips.push(`This vegetation type is poor for ${cfg.name} — seek areas with ${veg}`);
  }

  // Add a species-specific tip from the config
  const tipIdx = Math.floor(Math.random() * cfg.huntingTips.length);
  tips.push(cfg.huntingTips[tipIdx]);

  return tips.slice(0, 4);
}

// ── Main scoring function ────────────────────────────────────────────────────

export function scoreHabitat(terrain: TerrainPoint, species: Species): HabitatScore {
  const cfg = SPECIES_CONFIGS[species];
  const { weights } = cfg;

  const elevFactor = scoreElevation(terrain.elevation, species);
  const slopeFactor = scoreSlope(terrain.slope, species);
  const aspectFactor = scoreAspect(terrain.aspect, species);
  const vegFactor = scoreVegetation(terrain.landcover, species);

  // Weighted average
  const overall =
    (elevFactor.percentage * weights.elevation +
      slopeFactor.percentage * weights.slope +
      aspectFactor.percentage * weights.aspect +
      vegFactor.percentage * weights.vegetation) /
    100;

  const factors = {
    elevation: elevFactor,
    slope: slopeFactor,
    aspect: aspectFactor,
    vegetation: vegFactor,
  };

  return {
    species,
    overallScore: Math.round(overall),
    grade: gradeFromScore(overall),
    factors,
    tips: buildTips(factors, species, terrain),
    terrain,
  };
}

/** Analyze a location for multiple species at once. */
export function scoreAllSpecies(
  terrain: TerrainPoint,
  species: Species[],
): HabitatScore[] {
  return species.map((s) => scoreHabitat(terrain, s)).sort(
    (a, b) => b.overallScore - a.overallScore,
  );
}
