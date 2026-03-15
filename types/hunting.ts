export type Species =
  | 'elk'
  | 'mule-deer'
  | 'whitetail-deer'
  | 'antelope'
  | 'moose'
  | 'bighorn-sheep'
  | 'mountain-goat'
  | 'bear'
  | 'mountain-lion';

export type HuntType = 'archery' | 'rifle' | 'muzzleloader';
export type LicenseType = 'general' | 'limited' | 'special';

export interface HuntingUnit {
  id: string;
  state: string;
  unitNumber: string;
  unitName: string;
  region: string;
  description: string;
  centerLat: number;
  centerLng: number;
  boundingBox: {
    north: number;
    south: number;
    east: number;
    west: number;
  };
  elevationRange: { min: number; max: number };
  primarySpecies: Species[];
  publicLandPercent: number;
}

export interface DrawOddsEntry {
  id: string;
  unitId: string;
  species: Species;
  huntType: HuntType;
  licenseType: LicenseType;
  year: number;
  applicants: number;
  tags: number;
  successRate: number; // 0–1
  avgPointsAwarded: number;
  minPointsForSuccess: number;
  trend: 'improving' | 'declining' | 'stable';
  notes?: string;
}

export interface FilterState {
  species: Species | 'all';
  huntType: HuntType | 'all';
  sortBy: 'odds-high' | 'odds-low' | 'unit-number' | 'tags';
  searchQuery: string;
}
