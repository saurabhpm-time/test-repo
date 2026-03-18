import React, {useRef} from 'react';
import {Animated, Pressable, StyleSheet, Text, View} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {COLORS, RADIUS, SHADOW, SPACING} from '../utils/theme';

function GameCard({title, description, icon, onPress, width, accent, meta}) {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.97,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      friction: 5,
      tension: 70,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View style={{transform: [{scale}], width}}>
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={styles.card}>
        <View style={[styles.glow, {backgroundColor: accent}]} />
        <View style={styles.topRow}>
          <View style={styles.iconWrap}>
            <MaterialCommunityIcons name={icon} size={30} color={COLORS.white} />
          </View>
          <View style={styles.metaPill}>
            <Text style={styles.metaText}>{meta}</Text>
          </View>
        </View>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
        <View style={styles.footerRow}>
          <Text style={styles.footerText}>Tap to play</Text>
          <MaterialCommunityIcons
            color={COLORS.primary}
            name="arrow-right-circle"
            size={22}
          />
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderColor: 'rgba(255, 255, 255, 0.75)',
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    minHeight: 180,
    overflow: 'hidden',
    padding: SPACING.lg,
    position: 'relative',
    ...SHADOW,
  },
  glow: {
    borderRadius: 120,
    height: 100,
    opacity: 0.2,
    position: 'absolute',
    right: -14,
    top: -18,
    width: 100,
  },
  iconWrap: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    height: 56,
    justifyContent: 'center',
    width: 56,
  },
  topRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.lg,
  },
  metaPill: {
    backgroundColor: COLORS.surfaceStrong,
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 6,
  },
  metaText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: 18,
    fontWeight: '800',
    marginBottom: SPACING.xs,
  },
  description: {
    color: COLORS.textSecondary,
    fontSize: 14,
    lineHeight: 21,
  },
  footerRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 'auto',
    paddingTop: SPACING.lg,
  },
  footerText: {
    color: COLORS.textPrimary,
    fontSize: 13,
    fontWeight: '800',
  },
});

export default GameCard;
