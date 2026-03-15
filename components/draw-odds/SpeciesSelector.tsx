import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SPECIES_CONFIGS } from '../../constants/species';
import { BorderRadius, Colors, FontSize, FontWeight, Spacing } from '../../constants/theme';
import type { Species } from '../../types/hunting';

const ALL_SPECIES: Array<Species | 'all'> = [
  'all',
  'elk',
  'mule-deer',
  'whitetail-deer',
  'antelope',
  'moose',
  'bighorn-sheep',
  'mountain-goat',
  'bear',
  'mountain-lion',
];

interface SpeciesSelectorProps {
  selected: Species | 'all';
  onChange: (species: Species | 'all') => void;
}

export function SpeciesSelector({ selected, onChange }: SpeciesSelectorProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {ALL_SPECIES.map((s) => {
        const isActive = selected === s;
        const cfg = s === 'all' ? null : SPECIES_CONFIGS[s];
        return (
          <TouchableOpacity
            key={s}
            style={[styles.chip, isActive && styles.chipActive]}
            onPress={() => onChange(s)}
            activeOpacity={0.7}
          >
            {cfg && <Text style={styles.emoji}>{cfg.emoji}</Text>}
            <Text style={[styles.label, isActive && styles.labelActive]}>
              {s === 'all' ? 'All Species' : cfg?.name ?? s}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    gap: Spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.round,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 5,
  },
  chipActive: {
    backgroundColor: Colors.amber,
    borderColor: Colors.amber,
  },
  emoji: {
    fontSize: 15,
  },
  label: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    color: Colors.textSecondary,
  },
  labelActive: {
    color: Colors.textInverse,
    fontWeight: FontWeight.bold,
  },
});
