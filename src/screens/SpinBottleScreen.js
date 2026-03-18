import React, {useEffect, useRef, useState} from 'react';
import {Animated, Easing, StyleSheet, Text, View} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AppButton from '../components/AppButton';
import GameHero from '../components/GameHero';
import ScreenWrapper from '../components/ScreenWrapper';
import {getBottleDirection, randomInteger} from '../utils/gameHelpers';
import {playSound, SOUND_KEYS} from '../utils/soundEffects';
import {COLORS, RADIUS, SHADOW, SPACING, TYPOGRAPHY} from '../utils/theme';

function SpinBottleScreen() {
  const rotation = useRef(new Animated.Value(0)).current;
  const ringPulse = useRef(new Animated.Value(1)).current;
  const [result, setResult] = useState({label: 'North', angle: 0});
  const [isSpinning, setIsSpinning] = useState(false);

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(ringPulse, {
          toValue: 1.03,
          duration: 1500,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(ringPulse, {
          toValue: 1,
          duration: 1500,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    );

    animation.start();

    return () => animation.stop();
  }, [ringPulse]);

  const bottleRotation = rotation.interpolate({
    inputRange: [0, 360],
    outputRange: ['0deg', '360deg'],
  });

  const handleSpin = () => {
    if (isSpinning) {
      return;
    }

    const extraAngle = randomInteger(0, 359);
    const finalAngle = 1440 + extraAngle;

    setIsSpinning(true);
    rotation.setValue(0);
    playSound(SOUND_KEYS.bottleSpin, {volume: 0.6, speed: 0.96});

    Animated.timing(rotation, {
      toValue: finalAngle,
      duration: 2100,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start(() => {
      setResult(getBottleDirection(finalAngle));
      setIsSpinning(false);
    });
  };

  return (
    <ScreenWrapper contentContainerStyle={styles.container}>
      <GameHero
        description="Launch a long spin, watch the bottle settle, and use the final direction to choose the next player."
        eyebrow="Party Game"
        icon="bottle-wine-outline"
        title="Spin and let fate point"
      />

      <View style={styles.board}>
        <Animated.View style={[styles.ringGlow, {transform: [{scale: ringPulse}]}]} />
        <View style={styles.ring} />
        <Text style={[styles.directionMarker, styles.north]}>N</Text>
        <Text style={[styles.directionMarker, styles.east]}>E</Text>
        <Text style={[styles.directionMarker, styles.south]}>S</Text>
        <Text style={[styles.directionMarker, styles.west]}>W</Text>

        <Animated.View style={[styles.bottleWrap, {transform: [{rotate: bottleRotation}]}]}>
          <MaterialCommunityIcons
            color={COLORS.primary}
            name="bottle-wine-outline"
            size={120}
          />
        </Animated.View>
      </View>

      <View style={styles.resultCard}>
        <Text style={styles.resultLabel}>Pointer Result</Text>
        <Text style={styles.resultValue}>{result.label}</Text>
        <Text style={styles.resultMeta}>{`${Math.round(result.angle)}°`}</Text>
      </View>

      <AppButton
        label={isSpinning ? 'Spinning...' : 'Spin'}
        onPress={handleSpin}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  board: {
    alignItems: 'center',
    height: 280,
    justifyContent: 'center',
    marginBottom: SPACING.xl,
    width: 280,
  },
  ringGlow: {
    backgroundColor: 'rgba(0, 172, 193, 0.14)',
    borderRadius: 160,
    height: 300,
    position: 'absolute',
    width: 300,
  },
  ring: {
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderColor: 'rgba(0, 124, 145, 0.18)',
    borderRadius: 140,
    borderWidth: 2,
    height: 280,
    position: 'absolute',
    width: 280,
    ...SHADOW,
  },
  bottleWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 180,
  },
  directionMarker: {
    color: COLORS.textSecondary,
    fontSize: 16,
    fontWeight: '800',
    position: 'absolute',
  },
  north: {
    top: 20,
  },
  east: {
    right: 22,
  },
  south: {
    bottom: 20,
  },
  west: {
    left: 22,
  },
  resultCard: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderColor: 'rgba(255, 255, 255, 0.82)',
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    marginBottom: SPACING.xl,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.lg,
    width: '100%',
    ...SHADOW,
  },
  resultLabel: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.caption,
    marginBottom: SPACING.xs,
    textTransform: 'uppercase',
  },
  resultValue: {
    color: COLORS.textPrimary,
    fontSize: 28,
    fontWeight: '900',
  },
  resultMeta: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '700',
    marginTop: SPACING.xs,
  },
});

export default SpinBottleScreen;
