import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {COLORS, SHADOW, SPACING} from '../utils/theme';

function GameLogo({compact = false}) {
  return (
    <View style={styles.wrap}>
      <View style={[styles.markShell, compact && styles.markShellCompact]}>
        <View style={styles.ring} />
        <View style={styles.spark} />
      </View>
      <View style={[styles.mark, compact && styles.markCompact]}>
        <View style={styles.markGlow} />
        <View style={styles.buttonDotLeft} />
        <View style={styles.buttonDotRight} />
        <MaterialCommunityIcons
          color={COLORS.white}
          name="controller-classic"
          size={compact ? 22 : 34}
        />
      </View>
      <View style={styles.textWrap}>
        <Text style={[styles.title, compact && styles.titleCompact]}>
          Mini Games Hub
        </Text>
        <Text style={[styles.subtitle, compact && styles.subtitleCompact]}>
          Quick arcade fun
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  markShell: {
    alignItems: 'center',
    height: 78,
    justifyContent: 'center',
    marginRight: -66,
    width: 78,
    zIndex: 0,
  },
  markShellCompact: {
    height: 48,
    marginRight: -40,
    width: 48,
  },
  ring: {
    borderColor: '#91EAF2',
    borderRadius: 999,
    borderWidth: 3,
    height: '100%',
    opacity: 0.5,
    position: 'absolute',
    width: '100%',
  },
  spark: {
    backgroundColor: '#91EAF2',
    borderRadius: 999,
    height: 10,
    position: 'absolute',
    right: 2,
    top: 6,
    width: 10,
  },
  mark: {
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.18)',
    height: 72,
    justifyContent: 'center',
    marginRight: SPACING.md,
    overflow: 'hidden',
    position: 'relative',
    width: 72,
    ...SHADOW,
  },
  markCompact: {
    borderRadius: 18,
    height: 44,
    marginRight: SPACING.sm,
    width: 44,
  },
  markGlow: {
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderRadius: 999,
    height: 38,
    position: 'absolute',
    top: 8,
    width: 38,
  },
  buttonDotLeft: {
    backgroundColor: '#C9F5F8',
    borderRadius: 999,
    height: 6,
    left: 18,
    position: 'absolute',
    top: 17,
    width: 6,
  },
  buttonDotRight: {
    backgroundColor: '#C9F5F8',
    borderRadius: 999,
    height: 6,
    position: 'absolute',
    right: 18,
    top: 17,
    width: 6,
  },
  textWrap: {
    flexShrink: 1,
  },
  title: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 0.2,
  },
  titleCompact: {
    fontSize: 18,
  },
  subtitle: {
    color: '#BEEEF3',
    fontSize: 13,
    fontWeight: '700',
    marginTop: 2,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },
  subtitleCompact: {
    fontSize: 11,
  },
});

export default GameLogo;
