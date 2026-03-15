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
import type { DrawOddsEntry, HuntingUnit } from '../../types/hunting';
import { Badge } from '../ui/Badge';
import { ProgressBar } from '../ui/ProgressBar';

interface UnitCardProps {
  unit: HuntingUnit;
  odds: DrawOddsEntry;
}

function oddsColor(rate: number): string {
  if (rate > 0.3) return Colors.oddsHigh;
  if (rate > 0.15) return Colors.oddsMedium;
  return Colors.oddsLow;
}

function oddsBackground(rate: number): string {
  if (rate > 0.3) return '#1B3A1C';
  if (rate > 0.15) return '#3A2C0A';
  return '#3A1010';
}

function trendIcon(trend: DrawOddsEntry['trend']): string {
  if (trend === 'improving') return '↑';
  if (trend === 'declining') return '↓';
  return '→';
}

function trendColor(trend: DrawOddsEntry['trend']): string {
  if (trend === 'improving') return Colors.oddsHigh;
  if (trend === 'declining') return Colors.oddsLow;
  return Colors.textMuted;
}

function huntTypeLabel(type: DrawOddsEntry['huntType']): string {
  return type.charAt(0).toUpperCase() + type.slice(1);
}

function licenseLabel(type: DrawOddsEntry['licenseType']): string {
  const map: Record<DrawOddsEntry['licenseType'], string> = {
    general: 'General B',
    limited: 'Limited Entry',
    special: 'Special Permit',
  };
  return map[type];
}

export function UnitCard({ unit, odds }: UnitCardProps) {
  const species = SPECIES_CONFIGS[odds.species];
  const rate = odds.successRate;
  const color = oddsColor(rate);
  const bg = oddsBackground(rate);
  const fillPct = Math.min(100, (odds.tags / Math.max(odds.applicants, 1)) * 100);

  return (
    <View style={styles.card}>
      {/* Header row */}
      <View style={styles.header}>
        <View style={styles.unitInfo}>
          <Text style={styles.unitNumber}>{unit.unitNumber}</Text>
          <Text style={styles.unitName}>{unit.unitName}</Text>
          <Text style={styles.region}>{unit.region}</Text>
        </View>
        <View style={[styles.oddsBadge, { backgroundColor: bg }]}>
          <Text style={[styles.oddsPercent, { color }]}>{(rate * 100).toFixed(0)}%</Text>
          <Text style={[styles.oddsLabel, { color }]}>draw odds</Text>
          <Text style={[styles.trend, { color: trendColor(odds.trend) }]}>
            {trendIcon(odds.trend)} {odds.trend}
          </Text>
        </View>
      </View>

      {/* Applicants vs tags bar */}
      <View style={styles.barSection}>
        <View style={styles.barRow}>
          <Text style={styles.barLabel}>
            {odds.tags.toLocaleString()} tags / {odds.applicants.toLocaleString()} applicants
          </Text>
        </View>
        <ProgressBar value={fillPct} color={color} height={5} />
      </View>

      {/* Badges row */}
      <View style={styles.badges}>
        <Badge
          label={`${species.emoji} ${species.name}`}
          color={Colors.text}
          backgroundColor={Colors.surfaceHighlight}
          size="sm"
        />
        <Badge
          label={huntTypeLabel(odds.huntType)}
          color={Colors.amber}
          backgroundColor="#2A2000"
          size="sm"
        />
        <Badge
          label={licenseLabel(odds.licenseType)}
          color={Colors.textSecondary}
          backgroundColor={Colors.surface}
          size="sm"
        />
        {odds.minPointsForSuccess > 0 && (
          <Badge
            label={`${odds.minPointsForSuccess}+ pts`}
            color={Colors.info}
            backgroundColor="#0A1A2A"
            size="sm"
          />
        )}
      </View>

      {/* Public land and elevation */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          🏔 {unit.elevationRange.min.toLocaleString()}–{unit.elevationRange.max.toLocaleString()} ft
        </Text>
        <Text style={styles.footerText}>
          🌲 {unit.publicLandPercent}% public land
        </Text>
      </View>

      {odds.notes && <Text style={styles.notes}>{odds.notes}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  unitInfo: {
    flex: 1,
    gap: 2,
  },
  unitNumber: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.extraBold,
    color: Colors.text,
    letterSpacing: -0.5,
  },
  unitName: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.semiBold,
    color: Colors.text,
  },
  region: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    marginTop: 2,
  },
  oddsBadge: {
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
    minWidth: 90,
  },
  oddsPercent: {
    fontSize: FontSize.xxxl,
    fontWeight: FontWeight.extraBold,
    lineHeight: 36,
  },
  oddsLabel: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.medium,
  },
  trend: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.medium,
    textTransform: 'capitalize',
    marginTop: 2,
  },
  barSection: {
    gap: Spacing.xs,
  },
  barRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  barLabel: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
  },
  footer: {
    flexDirection: 'row',
    gap: Spacing.lg,
  },
  footerText: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
  },
  notes: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    fontStyle: 'italic',
    lineHeight: 16,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: Spacing.sm,
  },
});
