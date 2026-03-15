import React from 'react';
import { StyleSheet, View } from 'react-native';
import { BorderRadius, Colors } from '../../constants/theme';

interface ProgressBarProps {
  value: number; // 0–100
  color?: string;
  height?: number;
}

export function ProgressBar({ value, color = Colors.primary, height = 6 }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <View style={[styles.track, { height }]}>
      <View style={[styles.fill, { width: `${clamped}%`, backgroundColor: color, height }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    backgroundColor: Colors.surfaceHighlight,
    borderRadius: BorderRadius.round,
    overflow: 'hidden',
    width: '100%',
  },
  fill: {
    borderRadius: BorderRadius.round,
  },
});
