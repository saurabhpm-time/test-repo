import React, {useEffect, useRef} from 'react';
import {Animated, Easing, StyleSheet, View} from 'react-native';
import {COLORS} from '../utils/theme';

function AnimatedOrb({style, duration, travel}) {
  const translate = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(translate, {
          toValue: 1,
          duration,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(translate, {
          toValue: 0,
          duration,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    );

    animation.start();

    return () => animation.stop();
  }, [duration, translate]);

  const translateY = translate.interpolate({
    inputRange: [0, 1],
    outputRange: [0, travel],
  });

  const scale = translate.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.08],
  });

  return <Animated.View pointerEvents="none" style={[styles.orb, style, {transform: [{translateY}, {scale}]}]} />;
}

function AmbientBackground() {
  return (
    <View pointerEvents="none" style={styles.container}>
      <AnimatedOrb duration={4200} style={styles.orbOne} travel={14} />
      <AnimatedOrb duration={5200} style={styles.orbTwo} travel={-18} />
      <AnimatedOrb duration={6100} style={styles.orbThree} travel={10} />
      <View style={styles.grid} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  orb: {
    borderRadius: 999,
    position: 'absolute',
  },
  orbOne: {
    backgroundColor: 'rgba(0, 124, 145, 0.13)',
    height: 220,
    left: -40,
    top: -20,
    width: 220,
  },
  orbTwo: {
    backgroundColor: 'rgba(0, 172, 193, 0.11)',
    height: 180,
    right: -20,
    top: 170,
    width: 180,
  },
  orbThree: {
    backgroundColor: 'rgba(178, 235, 242, 0.5)',
    bottom: -30,
    height: 220,
    right: 30,
    width: 220,
  },
  grid: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.secondary,
    opacity: 0.35,
  },
});

export default AmbientBackground;
