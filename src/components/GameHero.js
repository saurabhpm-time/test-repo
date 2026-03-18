import React, {useEffect, useRef} from 'react';
import {Animated, Easing, StyleSheet, Text, View} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {COLORS, RADIUS, SHADOW, SPACING, TYPOGRAPHY} from '../utils/theme';

function GameHero({eyebrow, title, description, icon}) {
  const fade = useRef(new Animated.Value(0)).current;
  const rise = useRef(new Animated.Value(16)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 420,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(rise, {
        toValue: 0,
        duration: 420,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [fade, rise]);

  return (
    <Animated.View
      style={[
        styles.card,
        {
          opacity: fade,
          transform: [{translateY: rise}],
        },
      ]}>
      <View style={styles.badge}>
        <MaterialCommunityIcons color={COLORS.white} name={icon} size={22} />
      </View>
      <Text style={styles.eyebrow}>{eyebrow}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.dark,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    marginBottom: SPACING.xl,
    overflow: 'hidden',
    padding: SPACING.xl,
    ...SHADOW,
  },
  badge: {
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.md,
    height: 48,
    justifyContent: 'center',
    marginBottom: SPACING.md,
    width: 48,
  },
  eyebrow: {
    color: '#91EAF2',
    fontSize: TYPOGRAPHY.caption,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: SPACING.xs,
    textTransform: 'uppercase',
  },
  title: {
    color: COLORS.white,
    fontSize: TYPOGRAPHY.subtitle,
    fontWeight: '900',
    marginBottom: SPACING.xs,
  },
  description: {
    color: '#D1F5F8',
    fontSize: TYPOGRAPHY.body,
    lineHeight: 22,
  },
});

export default GameHero;
