import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SPECIES_CONFIGS } from '../../constants/species';
import {
  BorderRadius,
  Colors,
  FontSize,
  FontWeight,
  Spacing,
} from '../../constants/theme';
import type { HabitatScore } from '../../types/terrain';

interface HabitatScoreCardProps {
  score: HabitatScore;
}

function gradeColor(grade: HabitatScore['grade']): string {
  if (grade.startsWith('A')) return Colors.scoreExcellent;
  if (grade.startsWith('B')) return Colors.scoreGood;
  if (grade.startsWith('C')) return Colors.scoreFair;
  return Colors.scorePoor;
}

function qualityColor(quality: 'excellent' | 'good' | 'fair' | 'poor'): string {
  const map = {
    excellent: Colors.scoreExcellent,
    good: Colors.scoreGood,
    fair: Colors.scoreFair,
    poor: Colors.scorePoor,
  };
  return map[quality];
}

export function HabitatScoreCard({ score }: HabitatScoreCardProps) {
  const cfg = SPECIES_CONFIGS[score.species];
  const color = gradeColor(score.grade);

  return (
    <View style={styles.card}>
      {/* Species header + overall grade */}
      <View style={styles.header}>
        <View>
          <Text style={styles.speciesEmoji}>{cfg.emoji}</Text>
          <Text style={styles.speciesName}>{cfg.name} Habitat</Text>
          <Text style={styles.coordinates}>
            {score.terrain.lat.toFixed(4)}°, {score.terrain.lng.toFixed(4)}°
          </Text>
        </View>
        <View style={[styles.gradeBadge, { borderColor: color }]}>
          <Text style={[styles.gradeText, { color }]}>{score.grade}</Text>
          <Text style={[styles.scoreText, { color }]}>{score.overallScore}</Text>
          <Text style={styles.scoreMax}>/100</Text>
        </View>
      </View>

      {/* Terrain summary */}
      <View style={styles.terrainRow}>
        <View style={styles.terrainItem}>
          <Text style={styles.terrainValue}>{score.terrain.elevation.toLocaleString()}'</Text>
          <Text style={styles.terrainLabel}>Elevation</Text>
        </View>
        <View style={styles.terrainItem}>
          <Text style={styles.terrainValue}>{score.terrain.slope.toFixed(1)}°</Text>
          <Text style={styles.terrainLabel}>Slope</Text>
        </View>
        <View style={styles.terrainItem}>
          <Text style={styles.terrainValue}>{score.terrain.aspectDirection}</Text>
          <Text style={styles.terrainLabel}>Aspect</Text>
        </View>
        <View style={styles.terrainItem}>
          <Text style={styles.terrainValue} numberOfLines={1}>
            {score.terrain.landcoverLabel.split(' ')[0]}
          </Text>
          <Text style={styles.terrainLabel}>Cover</Text>
        </View>
      </View>

      {/* Factor scores */}
      <View style={styles.factors}>
        {Object.values(score.factors).map((factor) => (
          <View key={factor.label} style={styles.factorRow}>
            <Text style={styles.factorIcon}>{factor.icon}</Text>
            <View style={styles.factorInfo}>
              <View style={styles.factorHeader}>
                <Text style={styles.factorLabel}>{factor.label}</Text>
                <Text style={[styles.factorPct, { color: qualityColor(factor.quality) }]}>
                  {factor.percentage}%
                </Text>
              </View>
              <View style={styles.factorTrack}>
                <View
                  style={[
                    styles.factorFill,
                    {
                      width: `${factor.percentage}%`,
                      backgroundColor: qualityColor(factor.quality),
                    },
                  ]}
                />
              </View>
              <Text style={styles.factorDesc} numberOfLines={2}>
                {factor.description}
              </Text>
            </View>
          </View>
        ))}
      </View>

      {/* Tips */}
      {score.tips.length > 0 && (
        <View style={styles.tipsSection}>
          <Text style={styles.tipsHeader}>🎯 Hunting Tips</Text>
          {score.tips.map((tip, i) => (
            <Text key={i} style={styles.tip}>
              • {tip}
            </Text>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    gap: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  speciesEmoji: {
    fontSize: 28,
    marginBottom: 2,
  },
  speciesName: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  coordinates: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    marginTop: 2,
  },
  gradeBadge: {
    borderRadius: BorderRadius.md,
    borderWidth: 2,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
    minWidth: 70,
    backgroundColor: Colors.background,
  },
  gradeText: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.extraBold,
    lineHeight: 28,
  },
  scoreText: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    lineHeight: 24,
  },
  scoreMax: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
  },
  terrainRow: {
    flexDirection: 'row',
    backgroundColor: Colors.surfaceElevated,
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.md,
  },
  terrainItem: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  terrainValue: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  terrainLabel: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
  },
  factors: {
    gap: Spacing.md,
  },
  factorRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    alignItems: 'flex-start',
  },
  factorIcon: {
    fontSize: 18,
    width: 24,
    textAlign: 'center',
    marginTop: 2,
  },
  factorInfo: {
    flex: 1,
    gap: 4,
  },
  factorHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  factorLabel: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semiBold,
    color: Colors.text,
  },
  factorPct: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
  },
  factorTrack: {
    height: 5,
    backgroundColor: Colors.surfaceHighlight,
    borderRadius: BorderRadius.round,
    overflow: 'hidden',
  },
  factorFill: {
    height: 5,
    borderRadius: BorderRadius.round,
  },
  factorDesc: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    lineHeight: 15,
  },
  tipsSection: {
    backgroundColor: Colors.surfaceElevated,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    gap: Spacing.xs,
    borderLeftWidth: 3,
    borderLeftColor: Colors.amber,
  },
  tipsHeader: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
    color: Colors.amber,
    marginBottom: 2,
  },
  tip: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
});
