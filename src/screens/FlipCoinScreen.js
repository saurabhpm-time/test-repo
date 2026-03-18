import React, {useEffect, useRef, useState} from 'react';
import {Animated, Easing, Platform, StyleSheet, Text, Vibration, View} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AppButton from '../components/AppButton';
import GameHero from '../components/GameHero';
import ScreenWrapper from '../components/ScreenWrapper';
import {randomChoice} from '../utils/gameHelpers';
import {playSound, SOUND_KEYS} from '../utils/soundEffects';
import {COLORS, RADIUS, SHADOW, SPACING, TYPOGRAPHY} from '../utils/theme';

function FlipCoinScreen() {
  const rotation = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(1)).current;
  const [result, setResult] = useState('Heads');
  const [isFlipping, setIsFlipping] = useState(false);

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1.04,
          duration: 1400,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 1400,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    );

    animation.start();

    return () => animation.stop();
  }, [pulse]);

  const rotateY = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '1440deg'],
  });

  const coinScale = rotation.interpolate({
    inputRange: [0, 0.4, 0.7, 1],
    outputRange: [1, 1.08, 0.98, 1],
  });

  const handleFlipCoin = () => {
    if (isFlipping) {
      return;
    }

    const nextResult = randomChoice(['Heads', 'Tails']);

    setIsFlipping(true);
    rotation.setValue(0);
    playSound(SOUND_KEYS.coinFlip, {volume: 0.55, speed: 1.05});

    Animated.timing(rotation, {
      toValue: 1,
      duration: 1100,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start(() => {
      setResult(nextResult);
      setIsFlipping(false);
      if (Platform.OS !== 'android') {
        Vibration.vibrate(35);
      }
    });
  };

  return (
    <ScreenWrapper contentContainerStyle={styles.container}>
      <GameHero
        description="Tap once to launch a polished coin toss with a quick hit of motion and tactile feedback."
        eyebrow="Luck Game"
        icon="google-circles-communities"
        title="Flip for the reveal"
      />

      <View style={styles.stage}>
        <Animated.View style={[styles.halo, {transform: [{scale: pulse}]}]} />
        <Animated.View
          style={[styles.coin, {transform: [{rotateY}, {scale: coinScale}]}]}>
          <MaterialCommunityIcons
            color={COLORS.primary}
            name={
              result === 'Heads'
                ? 'alpha-h-circle-outline'
                : 'alpha-t-circle-outline'
            }
            size={84}
          />
        </Animated.View>
      </View>

      <View style={styles.resultCard}>
        <Text style={styles.resultLabel}>Result</Text>
        <Text style={styles.resultValue}>{result}</Text>
        <Text style={styles.resultHint}>
          {result === 'Heads' ? 'Fortune favors the bold.' : 'The other side wins this round.'}
        </Text>
      </View>

      <AppButton
        label={isFlipping ? 'Flipping...' : 'Flip Coin'}
        onPress={handleFlipCoin}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
  },
  stage: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.xl,
    minHeight: 240,
  },
  halo: {
    backgroundColor: 'rgba(0, 124, 145, 0.12)',
    borderRadius: 140,
    height: 220,
    position: 'absolute',
    width: 220,
  },
  coin: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    borderColor: '#8EDCE6',
    borderRadius: 120,
    borderWidth: 8,
    height: 180,
    justifyContent: 'center',
    width: 180,
    ...SHADOW,
  },
  resultCard: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderColor: 'rgba(255, 255, 255, 0.82)',
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    marginBottom: SPACING.xl,
    padding: SPACING.xl,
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
    fontSize: 30,
    fontWeight: '900',
    marginBottom: SPACING.xs,
  },
  resultHint: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.body,
    textAlign: 'center',
  },
});

export default FlipCoinScreen;
