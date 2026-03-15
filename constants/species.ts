import type { Species } from '../types/hunting';
import type { LandcoverType } from '../types/terrain';

export interface SpeciesConfig {
  id: Species;
  name: string;
  plural: string;
  emoji: string;
  color: string;
  elevationRange: {
    min: number;
    max: number;
    optimal: { min: number; max: number };
  }; // feet
  slopeRange: {
    min: number;
    max: number;
    optimal: { min: number; max: number };
  }; // degrees
  preferredAspectDegrees: number[]; // compass degrees (0=N, 90=E, etc.)
  preferredVegetation: LandcoverType[];
  weights: {
    elevation: number;
    slope: number;
    aspect: number;
    vegetation: number;
  }; // must sum to 100
  seasonalNotes: string;
  huntingTips: string[];
}

export const SPECIES_CONFIGS: Record<Species, SpeciesConfig> = {
  elk: {
    id: 'elk',
    name: 'Elk',
    plural: 'Elk',
    emoji: '🦌',
    color: '#8B4513',
    elevationRange: { min: 4000, max: 12000, optimal: { min: 6000, max: 9500 } },
    slopeRange: { min: 5, max: 45, optimal: { min: 15, max: 35 } },
    preferredAspectDegrees: [315, 0, 45, 90], // N, NE, E
    preferredVegetation: ['mixed-forest', 'evergreen-forest', 'grassland', 'shrub-scrub'],
    weights: { elevation: 30, slope: 20, aspect: 25, vegetation: 25 },
    seasonalNotes:
      'Elk move to lower elevations in late season. During rut (mid-Sept to mid-Oct), bulls are vocal and active during daylight.',
    huntingTips: [
      'Focus on north and east-facing slopes during warm weather',
      'Look for wallows, rubs, and well-worn trails near water',
      'Water sources are key — elk rarely bed far from water',
      'Thermal winds carry scent — approach from below in the morning',
      'Timber edges adjacent to meadows are prime feeding areas',
    ],
  },
  'mule-deer': {
    id: 'mule-deer',
    name: 'Mule Deer',
    plural: 'Mule Deer',
    emoji: '🦌',
    color: '#B8860B',
    elevationRange: { min: 3500, max: 10000, optimal: { min: 5000, max: 8000 } },
    slopeRange: { min: 10, max: 50, optimal: { min: 20, max: 40 } },
    preferredAspectDegrees: [135, 180, 225], // SE, S, SW
    preferredVegetation: ['shrub-scrub', 'mixed-forest', 'deciduous-forest', 'grassland'],
    weights: { elevation: 25, slope: 25, aspect: 25, vegetation: 25 },
    seasonalNotes:
      'Prefer broken terrain with rimrock and draws. South-facing slopes in winter, north-facing in summer.',
    huntingTips: [
      'Glass south-facing slopes and rimrock in early morning',
      'Saddles and benches between drainages are travel corridors',
      'Mule deer prefer to bed facing downhill with wind in their face',
      'Look for tracks in creek beds and watering areas at dawn/dusk',
      'During rut (Nov), follow does — bucks become more predictable',
    ],
  },
  'whitetail-deer': {
    id: 'whitetail-deer',
    name: 'Whitetail',
    plural: 'Whitetail Deer',
    emoji: '🦌',
    color: '#CD853F',
    elevationRange: { min: 2000, max: 6000, optimal: { min: 3000, max: 5000 } },
    slopeRange: { min: 0, max: 25, optimal: { min: 5, max: 20 } },
    preferredAspectDegrees: [0, 45, 90, 270, 315],
    preferredVegetation: [
      'deciduous-forest',
      'mixed-forest',
      'woody-wetlands',
      'grassland',
    ],
    weights: { elevation: 20, slope: 20, aspect: 25, vegetation: 35 },
    seasonalNotes:
      'Found primarily in Montana river valleys, river bottoms, and timbered foothills draws.',
    huntingTips: [
      'Focus on river bottoms and timbered creek drainages',
      'Food sources (ag fields, berry patches) near cover are prime',
      'Set up on funnel points between bedding and feeding areas',
      'Scrapes and rubs indicate buck activity during rut (late Oct–Nov)',
      'Hunt all-day during November rut — bucks move at midday',
    ],
  },
  antelope: {
    id: 'antelope',
    name: 'Antelope',
    plural: 'Antelope',
    emoji: '🦌',
    color: '#DAA520',
    elevationRange: { min: 2500, max: 6500, optimal: { min: 3500, max: 5500 } },
    slopeRange: { min: 0, max: 15, optimal: { min: 0, max: 8 } },
    preferredAspectDegrees: [0, 90, 180, 270], // all — prefers open country
    preferredVegetation: ['grassland', 'shrub-scrub', 'pasture'],
    weights: { elevation: 20, slope: 30, aspect: 10, vegetation: 40 },
    seasonalNotes: 'Prefer open, flat to rolling terrain with good visibility. Found in grasslands and sagebrush.',
    huntingTips: [
      'Glass from high points to spot herds from a distance',
      'Spot-and-stalk works well in open country',
      'Water holes are critical in dry summer months',
      'Antelope have excellent eyesight — stay below ridgelines when stalking',
      'Early season is easiest before hunting pressure pushes herds off',
    ],
  },
  moose: {
    id: 'moose',
    name: 'Moose',
    plural: 'Moose',
    emoji: '🫎',
    color: '#4A3728',
    elevationRange: { min: 3000, max: 9000, optimal: { min: 4000, max: 7000 } },
    slopeRange: { min: 0, max: 20, optimal: { min: 0, max: 10 } },
    preferredAspectDegrees: [0, 45, 90, 135, 180, 225, 270, 315],
    preferredVegetation: [
      'woody-wetlands',
      'herbaceous-wetlands',
      'deciduous-forest',
      'shrub-scrub',
    ],
    weights: { elevation: 20, slope: 20, aspect: 15, vegetation: 45 },
    seasonalNotes:
      'Highly dependent on willow, alder, and aquatic vegetation. Focus on marshes, beaver ponds, and willow drainages.',
    huntingTips: [
      'Look for moose in willow thickets and near standing water',
      'Beaver ponds and marshy areas are prime feeding spots',
      'During rut (Sept–Oct), bulls respond to calls and antler raking',
      'First and last light are most active times',
      'North-facing drainages with dense willows hold moose year-round',
    ],
  },
  'bighorn-sheep': {
    id: 'bighorn-sheep',
    name: 'Bighorn',
    plural: 'Bighorn Sheep',
    emoji: '🐑',
    color: '#8B7355',
    elevationRange: { min: 5000, max: 14000, optimal: { min: 7000, max: 11000 } },
    slopeRange: { min: 30, max: 75, optimal: { min: 40, max: 65 } },
    preferredAspectDegrees: [90, 135, 180, 225, 270], // S, SE, SW for grazing
    preferredVegetation: ['barren', 'grassland', 'shrub-scrub'],
    weights: { elevation: 30, slope: 35, aspect: 20, vegetation: 15 },
    seasonalNotes:
      'Require steep rocky terrain for escape cover. Gravelly outcrops and cliffs are essential habitat.',
    huntingTips: [
      'Look for bands on open, rocky south-facing slopes',
      'Rams often separate from ewes except during rut (Nov–Dec)',
      'Escape terrain (steep cliffs) must be within a short distance of feeding',
      'Glass extensively before moving — sheep blend perfectly with rock',
      'Physical fitness is critical — bighorn country is extreme terrain',
    ],
  },
  'mountain-goat': {
    id: 'mountain-goat',
    name: 'Mtn Goat',
    plural: 'Mountain Goats',
    emoji: '🐐',
    color: '#E8E8DC',
    elevationRange: { min: 6000, max: 14000, optimal: { min: 8000, max: 12000 } },
    slopeRange: { min: 40, max: 80, optimal: { min: 50, max: 70 } },
    preferredAspectDegrees: [0, 45, 90, 135, 180, 225, 270, 315],
    preferredVegetation: ['barren', 'grassland'],
    weights: { elevation: 40, slope: 40, aspect: 10, vegetation: 10 },
    seasonalNotes:
      'Occupy the most extreme terrain of any big game. Focus on near-vertical rock faces and alpine zones.',
    huntingTips: [
      'Alpine zones above 8,000 ft are core habitat',
      'Goats are often visible from great distances — glass cliff faces',
      'Approach from above when possible for a stalk',
      'Pack-out planning is critical — extreme terrain limits access',
      'Early season (Sept–Oct) before snowfall is the most accessible',
    ],
  },
  bear: {
    id: 'bear',
    name: 'Black Bear',
    plural: 'Black Bears',
    emoji: '🐻',
    color: '#3C3C3C',
    elevationRange: { min: 3000, max: 10000, optimal: { min: 5000, max: 8000 } },
    slopeRange: { min: 10, max: 40, optimal: { min: 15, max: 35 } },
    preferredAspectDegrees: [315, 0, 45, 90], // N, NE, E
    preferredVegetation: [
      'mixed-forest',
      'evergreen-forest',
      'deciduous-forest',
      'shrub-scrub',
    ],
    weights: { elevation: 20, slope: 20, aspect: 20, vegetation: 40 },
    seasonalNotes:
      'Highly food-motivated. Focus on huckleberry and serviceberry patches in late summer, forested north-facing slopes.',
    huntingTips: [
      'Find berry patches and focus hunting around those food sources',
      'Look for scratch trees, torn-apart logs, and scat to confirm presence',
      'North-facing slopes with forest and berry understory are prime',
      'Bears are most active at dawn and dusk',
      'In spring, focus on south-facing green-up areas as bears emerge',
    ],
  },
  'mountain-lion': {
    id: 'mountain-lion',
    name: 'Mountain Lion',
    plural: 'Mountain Lions',
    emoji: '🦁',
    color: '#C4A862',
    elevationRange: { min: 3000, max: 10000, optimal: { min: 5000, max: 8000 } },
    slopeRange: { min: 15, max: 50, optimal: { min: 20, max: 40 } },
    preferredAspectDegrees: [0, 45, 90, 135, 180, 225, 270, 315],
    preferredVegetation: ['evergreen-forest', 'mixed-forest', 'shrub-scrub'],
    weights: { elevation: 20, slope: 30, aspect: 15, vegetation: 35 },
    seasonalNotes:
      'Follow deer and elk herds. Focus on areas with abundant prey species and broken terrain for ambush cover.',
    huntingTips: [
      'Where deer and elk are, lions often follow — hunt prey habitat',
      'Rimrock, ledges, and cliff faces are prime ambush points',
      'Hound hunting is the most common method in Montana',
      'Fresh snow tracks are essential for locating lions',
      'Focus on drainages and creek bottoms with rim above',
    ],
  },
};
