import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {COLORS, RADIUS, SPACING} from '../utils/theme';

function InfoChip({label, value}) {
  return (
    <View style={styles.chip}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderColor: 'rgba(255, 255, 255, 0.12)',
    borderRadius: RADIUS.md,
    borderWidth: 1,
    minWidth: 94,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  value: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 2,
  },
  label: {
    color: '#C4EFF3',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
});

export default InfoChip;
