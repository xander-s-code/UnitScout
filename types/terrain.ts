import type { Species } from './hunting';

export type LandcoverType =
  | 'open-water'
  | 'developed'
  | 'barren'
  | 'deciduous-forest'
  | 'evergreen-forest'
  | 'mixed-forest'
  | 'shrub-scrub'
  | 'grassland'
  | 'pasture'
  | 'crops'
  | 'woody-wetlands'
  | 'herbaceous-wetlands'
  | 'unknown';

export const NLCD_CLASSES: Record<number, { type: LandcoverType; label: string }> = {
  11: { type: 'open-water', label: 'Open Water' },
  21: { type: 'developed', label: 'Developed (Open)' },
  22: { type: 'developed', label: 'Developed (Low)' },
  23: { type: 'developed', label: 'Developed (Medium)' },
  24: { type: 'developed', label: 'Developed (High)' },
  31: { type: 'barren', label: 'Barren / Rock' },
  41: { type: 'deciduous-forest', label: 'Deciduous Forest' },
  42: { type: 'evergreen-forest', label: 'Evergreen Forest' },
  43: { type: 'mixed-forest', label: 'Mixed Forest' },
  52: { type: 'shrub-scrub', label: 'Shrub / Scrub' },
  71: { type: 'grassland', label: 'Grassland / Herbaceous' },
  81: { type: 'pasture', label: 'Pasture / Hay' },
  82: { type: 'crops', label: 'Cultivated Crops' },
  90: { type: 'woody-wetlands', label: 'Woody Wetlands' },
  95: { type: 'herbaceous-wetlands', label: 'Emergent Wetlands' },
};

export interface TerrainPoint {
  lat: number;
  lng: number;
  elevation: number; // feet
  slope: number; // degrees
  aspect: number; // degrees (0 = N, 90 = E, 180 = S, 270 = W)
  aspectDirection: string; // 'N', 'NE', 'E', etc.
  landcover: LandcoverType;
  landcoverLabel: string;
}

export interface ScoreFactor {
  score: number;
  maxScore: number;
  percentage: number; // 0–100
  label: string;
  description: string;
  icon: string;
  quality: 'excellent' | 'good' | 'fair' | 'poor';
}

export interface HabitatScore {
  species: Species;
  overallScore: number; // 0–100
  grade: 'A+' | 'A' | 'A-' | 'B+' | 'B' | 'B-' | 'C+' | 'C' | 'C-' | 'D' | 'F';
  factors: {
    elevation: ScoreFactor;
    slope: ScoreFactor;
    aspect: ScoreFactor;
    vegetation: ScoreFactor;
  };
  tips: string[];
  terrain: TerrainPoint;
}
