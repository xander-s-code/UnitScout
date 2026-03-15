import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BorderRadius, Colors, FontSize, FontWeight, Spacing } from '../../constants/theme';

interface BadgeProps {
  label: string;
  color?: string;
  backgroundColor?: string;
  size?: 'sm' | 'md';
}

export function Badge({ label, color = Colors.text, backgroundColor = Colors.surfaceHighlight, size = 'md' }: BadgeProps) {
  return (
    <View style={[styles.badge, { backgroundColor }, size === 'sm' && styles.badgeSm]}>
      <Text style={[styles.label, { color }, size === 'sm' && styles.labelSm]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.round,
    alignSelf: 'flex-start',
  },
  badgeSm: {
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  label: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semiBold,
  },
  labelSm: {
    fontSize: FontSize.xs,
  },
});
