import React from 'react';
import { Linking, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { BorderRadius, Colors, FontSize, FontWeight, Spacing } from '../../constants/theme';

interface SettingRowProps {
  icon: string;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  value?: string;
}

function SettingRow({ icon, title, subtitle, onPress, value }: SettingRowProps) {
  return (
    <TouchableOpacity
      style={styles.row}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
    >
      <Text style={styles.rowIcon}>{icon}</Text>
      <View style={styles.rowContent}>
        <Text style={styles.rowTitle}>{title}</Text>
        {subtitle && <Text style={styles.rowSubtitle}>{subtitle}</Text>}
      </View>
      {value && <Text style={styles.rowValue}>{value}</Text>}
      {onPress && <Text style={styles.chevron}>›</Text>}
    </TouchableOpacity>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionContent}>{children}</View>
    </View>
  );
}

export default function SettingsScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* App header */}
        <View style={styles.appHeader}>
          <Text style={styles.appName}>🎯 UnitScout</Text>
          <Text style={styles.appVersion}>v1.0.0 — Montana Edition</Text>
          <Text style={styles.appTagline}>Draw odds & terrain analysis for the serious hunter</Text>
        </View>

        <Section title="Data & Coverage">
          <SettingRow
            icon="🗺"
            title="States Covered"
            value="Montana"
            subtitle="More states coming soon"
          />
          <SettingRow
            icon="📅"
            title="Draw Odds Season"
            value="2024"
          />
          <SettingRow
            icon="🛰"
            title="Elevation Data"
            subtitle="USGS National Elevation Dataset — real-time"
          />
          <SettingRow
            icon="🌿"
            title="Vegetation Data"
            subtitle="NLCD 2019 National Land Cover Database"
          />
        </Section>

        <Section title="Terrain Analysis">
          <SettingRow
            icon="⛰️"
            title="Elevation Source"
            value="USGS EPQS"
            subtitle="Accurate to ±1–3 feet"
          />
          <SettingRow
            icon="📐"
            title="Slope Calculation"
            value="5-point grid"
            subtitle="100m offset cardinal points"
          />
          <SettingRow
            icon="🧭"
            title="Aspect Calculation"
            subtitle="Downhill slope direction"
          />
        </Section>

        <Section title="Species Scoring Model">
          <SettingRow
            icon="🦌"
            title="Elk"
            subtitle="Elevation 30% · Aspect 25% · Vegetation 25% · Slope 20%"
          />
          <SettingRow
            icon="🦌"
            title="Mule Deer"
            subtitle="All factors weighted equally at 25%"
          />
          <SettingRow
            icon="🦌"
            title="Antelope"
            subtitle="Vegetation 40% · Slope 30% · Elevation 20% · Aspect 10%"
          />
          <SettingRow
            icon="🫎"
            title="Moose"
            subtitle="Vegetation 45% (willow/wetland dependent)"
          />
          <SettingRow
            icon="🐑"
            title="Bighorn Sheep"
            subtitle="Slope 35% · Elevation 30% — extreme terrain required"
          />
        </Section>

        <Section title="Data Sources">
          <SettingRow
            icon="🔗"
            title="Montana FWP Draw Odds"
            subtitle="fwp.mt.gov — annual license bureau reports"
            onPress={() => Linking.openURL('https://fwp.mt.gov')}
          />
          <SettingRow
            icon="🔗"
            title="USGS Elevation API"
            subtitle="epqs.nationalmap.gov/v1"
            onPress={() => Linking.openURL('https://epqs.nationalmap.gov/v1/')}
          />
          <SettingRow
            icon="🔗"
            title="NLCD Land Cover"
            subtitle="mrlc.gov — 30m resolution"
            onPress={() => Linking.openURL('https://www.mrlc.gov')}
          />
        </Section>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Draw odds data sourced from publicly available Montana FWP reports. Always verify with official sources before applying.
          </Text>
          <Text style={styles.footerText}>
            Terrain analysis is for informational purposes. Always check land status before hunting.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    paddingBottom: Spacing.xxxl,
    gap: Spacing.lg,
  },
  appHeader: {
    alignItems: 'center',
    paddingVertical: Spacing.xxl,
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
  },
  appName: {
    fontSize: FontSize.xxxl,
    fontWeight: FontWeight.extraBold,
    color: Colors.text,
  },
  appVersion: {
    fontSize: FontSize.sm,
    color: Colors.amber,
    fontWeight: FontWeight.semiBold,
  },
  appTagline: {
    fontSize: FontSize.sm,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 18,
  },
  section: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
  },
  sectionTitle: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.bold,
    color: Colors.amber,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  sectionContent: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    gap: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  rowIcon: {
    fontSize: 18,
    width: 24,
    textAlign: 'center',
  },
  rowContent: {
    flex: 1,
    gap: 2,
  },
  rowTitle: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.medium,
    color: Colors.text,
  },
  rowSubtitle: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    lineHeight: 15,
  },
  rowValue: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    fontWeight: FontWeight.medium,
  },
  chevron: {
    fontSize: FontSize.xl,
    color: Colors.textMuted,
    fontWeight: FontWeight.light,
  },
  footer: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
  },
  footerText: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    lineHeight: 16,
    textAlign: 'center',
  },
});
