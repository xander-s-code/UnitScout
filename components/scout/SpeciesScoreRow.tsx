import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SPECIES_CONFIGS } from '../../constants/species';
import { BorderRadius, Colors, FontSize, FontWeight, Spacing } from '../../constants/theme';
import type { HabitatScore } from '../../types/terrain';

interface SpeciesScoreRowProps {
  scores: HabitatScore[];
  selected: string;
  onSelect: (species: string) => void;
}

function gradeColor(grade: HabitatScore['grade']): string {
  if (grade.startsWith('A')) return Colors.scoreExcellent;
  if (grade.startsWith('B')) return Colors.scoreGood;
  if (grade.startsWith('C')) return Colors.scoreFair;
  return Colors.scorePoor;
}

export function SpeciesScoreRow({ scores, selected, onSelect }: SpeciesScoreRowProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Tap a species to see details</Text>
      <View style={styles.row}>
        {scores.map((score) => {
          const cfg = SPECIES_CONFIGS[score.species];
          const isSelected = selected === score.species;
          const color = gradeColor(score.grade);
          return (
            <TouchableOpacity
              key={score.species}
              style={[styles.item, isSelected && styles.itemSelected]}
              onPress={() => onSelect(score.species)}
              activeOpacity={0.7}
            >
              <Text style={styles.emoji}>{cfg.emoji}</Text>
              <Text style={[styles.grade, { color }]}>{score.grade}</Text>
              <Text style={styles.name} numberOfLines={1}>{cfg.name}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.sm,
  },
  header: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    justifyContent: 'center',
  },
  item: {
    alignItems: 'center',
    backgroundColor: Colors.surfaceElevated,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.sm,
    minWidth: 64,
    gap: 2,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  itemSelected: {
    borderColor: Colors.amber,
    backgroundColor: Colors.surfaceHighlight,
  },
  emoji: {
    fontSize: 20,
  },
  grade: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.extraBold,
  },
  name: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    textAlign: 'center',
  },
});
