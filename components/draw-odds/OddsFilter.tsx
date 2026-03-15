import React from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { BorderRadius, Colors, FontSize, FontWeight, Spacing } from '../../constants/theme';
import type { FilterState, HuntType } from '../../types/hunting';

interface OddsFilterProps {
  filter: FilterState;
  onChange: (filter: FilterState) => void;
  resultCount: number;
}

const HUNT_TYPES: Array<HuntType | 'all'> = ['all', 'archery', 'rifle', 'muzzleloader'];
const SORT_OPTIONS: Array<{ value: FilterState['sortBy']; label: string }> = [
  { value: 'odds-high', label: 'Best Odds' },
  { value: 'odds-low', label: 'Hardest' },
  { value: 'unit-number', label: 'Unit #' },
  { value: 'tags', label: 'Most Tags' },
];

export function OddsFilter({ filter, onChange, resultCount }: OddsFilterProps) {
  return (
    <View style={styles.container}>
      {/* Search */}
      <View style={styles.searchRow}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search units…"
          placeholderTextColor={Colors.textMuted}
          value={filter.searchQuery}
          onChangeText={(text) => onChange({ ...filter, searchQuery: text })}
          returnKeyType="search"
        />
        <Text style={styles.resultCount}>{resultCount} results</Text>
      </View>

      {/* Hunt type filter */}
      <View style={styles.row}>
        {HUNT_TYPES.map((type) => {
          const active = filter.huntType === type;
          return (
            <TouchableOpacity
              key={type}
              style={[styles.chip, active && styles.chipActive]}
              onPress={() => onChange({ ...filter, huntType: type })}
              activeOpacity={0.7}
            >
              <Text style={[styles.chipLabel, active && styles.chipLabelActive]}>
                {type === 'all' ? 'All Types' : type.charAt(0).toUpperCase() + type.slice(1)}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Sort */}
      <View style={styles.row}>
        <Text style={styles.sortLabel}>Sort:</Text>
        {SORT_OPTIONS.map((opt) => {
          const active = filter.sortBy === opt.value;
          return (
            <TouchableOpacity
              key={opt.value}
              style={[styles.sortChip, active && styles.sortChipActive]}
              onPress={() => onChange({ ...filter, sortBy: opt.value })}
              activeOpacity={0.7}
            >
              <Text style={[styles.sortChipLabel, active && styles.sortChipLabelActive]}>
                {opt.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
    paddingBottom: Spacing.sm,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    backgroundColor: Colors.surfaceElevated,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    color: Colors.text,
    fontSize: FontSize.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  resultCount: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    minWidth: 60,
    textAlign: 'right',
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.xs,
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  sortLabel: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    fontWeight: FontWeight.medium,
  },
  chip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.round,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  chipLabel: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    color: Colors.textSecondary,
  },
  chipLabelActive: {
    color: Colors.text,
  },
  sortChip: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.round,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  sortChipActive: {
    backgroundColor: Colors.surfaceHighlight,
    borderColor: Colors.borderLight,
  },
  sortChipLabel: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    fontWeight: FontWeight.medium,
  },
  sortChipLabelActive: {
    color: Colors.amber,
  },
});
