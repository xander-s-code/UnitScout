import React, { useMemo, useState } from 'react';
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { OddsFilter } from '../../components/draw-odds/OddsFilter';
import { SpeciesSelector } from '../../components/draw-odds/SpeciesSelector';
import { UnitCard } from '../../components/draw-odds/UnitCard';
import { Colors, FontSize, FontWeight, Spacing } from '../../constants/theme';
import { MONTANA_DRAW_ODDS } from '../../data/montana/draw-odds';
import { MONTANA_UNITS } from '../../data/montana/hunting-units';
import type { DrawOddsEntry, FilterState, Species } from '../../types/hunting';

const INITIAL_FILTER: FilterState = {
  species: 'all',
  huntType: 'all',
  sortBy: 'odds-high',
  searchQuery: '',
};

function sortEntries(entries: DrawOddsEntry[], sortBy: FilterState['sortBy']): DrawOddsEntry[] {
  return [...entries].sort((a, b) => {
    switch (sortBy) {
      case 'odds-high': return b.successRate - a.successRate;
      case 'odds-low': return a.successRate - b.successRate;
      case 'tags': return b.tags - a.tags;
      case 'unit-number': {
        const ua = MONTANA_UNITS.find((u) => u.id === a.unitId);
        const ub = MONTANA_UNITS.find((u) => u.id === b.unitId);
        return (ua?.unitNumber ?? '').localeCompare(ub?.unitNumber ?? '');
      }
      default: return 0;
    }
  });
}

export default function DrawOddsScreen() {
  const [filter, setFilter] = useState<FilterState>(INITIAL_FILTER);

  const filtered = useMemo(() => {
    let entries = MONTANA_DRAW_ODDS;

    if (filter.species !== 'all') {
      entries = entries.filter((e) => e.species === filter.species);
    }
    if (filter.huntType !== 'all') {
      entries = entries.filter((e) => e.huntType === filter.huntType);
    }
    if (filter.searchQuery.trim()) {
      const q = filter.searchQuery.toLowerCase();
      entries = entries.filter((e) => {
        const unit = MONTANA_UNITS.find((u) => u.id === e.unitId);
        return (
          unit?.unitNumber.toLowerCase().includes(q) ||
          unit?.unitName.toLowerCase().includes(q) ||
          unit?.region.toLowerCase().includes(q) ||
          e.species.includes(q)
        );
      });
    }

    return sortEntries(entries, filter.sortBy);
  }, [filter]);

  const handleSpeciesChange = (species: Species | 'all') => {
    setFilter((prev) => ({ ...prev, species }));
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Draw Odds</Text>
          <Text style={styles.headerSub}>Montana 2024 Season</Text>
        </View>
        <Text style={styles.headerBadge}>MT</Text>
      </View>

      {/* Species selector */}
      <SpeciesSelector selected={filter.species} onChange={handleSpeciesChange} />

      {/* Filters */}
      <OddsFilter filter={filter} onChange={setFilter} resultCount={filtered.length} />

      {/* Results */}
      {filtered.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyEmoji}>🔍</Text>
          <Text style={styles.emptyText}>No draw odds match your filters</Text>
          <Text style={styles.emptySubText}>Try adjusting the species or hunt type</Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => {
            const unit = MONTANA_UNITS.find((u) => u.id === item.unitId);
            if (!unit) return null;
            return <UnitCard unit={unit} odds={item} />;
          }}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  headerTitle: {
    fontSize: FontSize.xxxl,
    fontWeight: FontWeight.extraBold,
    color: Colors.text,
    letterSpacing: -1,
  },
  headerSub: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    marginTop: 2,
  },
  headerBadge: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.extraBold,
    color: Colors.amber,
    backgroundColor: Colors.surfaceElevated,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: 8,
    overflow: 'hidden',
  },
  list: {
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xxxl,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.xl,
  },
  emptyEmoji: {
    fontSize: 48,
  },
  emptyText: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.semiBold,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  emptySubText: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    textAlign: 'center',
  },
});
