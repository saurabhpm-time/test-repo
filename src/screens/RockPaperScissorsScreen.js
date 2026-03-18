import React, {useEffect, useRef, useState} from 'react';
import {Animated, Pressable, StyleSheet, Text, View} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import GameHero from '../components/GameHero';
import ScreenWrapper from '../components/ScreenWrapper';
import {RPS_CHOICES} from '../utils/gameData';
import {decideRpsWinner} from '../utils/gameHelpers';
import {playSound, SOUND_KEYS} from '../utils/soundEffects';
import {COLORS, RADIUS, SHADOW, SPACING, TYPOGRAPHY} from '../utils/theme';

function ChoiceBadge({label, icon, highlighted = false}) {
  return (
    <View style={[styles.choiceBadge, highlighted && styles.choiceBadgeHighlighted]}>
      <MaterialCommunityIcons
        color={highlighted ? COLORS.white : COLORS.primary}
        name={icon}
        size={40}
      />
      <Text
        style={[
          styles.choiceBadgeText,
          highlighted && styles.choiceBadgeTextHighlighted,
        ]}>
        {label}
      </Text>
    </View>
  );
}

function RockPaperScissorsScreen() {
  const [userChoice, setUserChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState('Pick a move to start the round.');
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    pulse.setValue(0.96);
    Animated.spring(pulse, {
      toValue: 1,
      friction: 5,
      tension: 80,
      useNativeDriver: true,
    }).start();
  }, [computerChoice, pulse, result, userChoice]);

  const handlePlayRound = choice => {
    const outcome = decideRpsWinner(choice);
    setUserChoice(choice);
    setComputerChoice(outcome.computerChoice);
    setResult(outcome.result);
    playSound(SOUND_KEYS.rpsRound, {
      volume: 0.58,
      speed: outcome.result === 'Win' ? 1.06 : 1,
    });
  };

  return (
    <ScreenWrapper contentContainerStyle={styles.container}>
      <GameHero
        description="Choose your move, trigger the showdown, and watch the round resolve with a clean versus layout."
        eyebrow="Battle Game"
        icon="hand-back-right-outline"
        title="Rock, paper, scissors"
      />

      <View style={styles.optionsRow}>
        {RPS_CHOICES.map(choice => (
          <Pressable
            key={choice.key}
            onPress={() => handlePlayRound(choice)}
            style={({pressed}) => [
              styles.optionCard,
              userChoice?.key === choice.key && styles.optionCardActive,
              pressed && styles.optionCardPressed,
            ]}>
            <MaterialCommunityIcons
              color={userChoice?.key === choice.key ? COLORS.white : COLORS.primary}
              name={choice.icon}
              size={26}
            />
            <Text
              style={[
                styles.optionLabel,
                userChoice?.key === choice.key && styles.optionLabelActive,
              ]}>
              {choice.label}
            </Text>
          </Pressable>
        ))}
      </View>

      <Animated.View style={[styles.resultCard, {transform: [{scale: pulse}]}]}>
        <Text style={styles.resultLabel}>Round Result</Text>
        <Text
          style={[
            styles.resultValue,
            result === 'Win' && styles.winText,
            result === 'Lose' && styles.loseText,
            result === 'Draw' && styles.drawText,
          ]}>
          {result}
        </Text>

        <View style={styles.choicesWrap}>
          <View style={styles.playerColumn}>
            <Text style={styles.playerLabel}>You</Text>
            <ChoiceBadge
              highlighted={result === 'Win'}
              icon={userChoice?.icon || 'help-circle-outline'}
              label={userChoice?.label || 'Waiting'}
            />
          </View>

          <View style={styles.playerColumn}>
            <Text style={styles.playerLabel}>Computer</Text>
            <ChoiceBadge
              highlighted={result === 'Lose'}
              icon={computerChoice?.icon || 'robot-outline'}
              label={computerChoice?.label || 'Waiting'}
            />
          </View>
        </View>
      </Animated.View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
  },
  optionsRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    justifyContent: 'space-between',
    marginBottom: SPACING.xl,
  },
  optionCard: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderColor: 'rgba(255, 255, 255, 0.82)',
    borderRadius: RADIUS.md,
    borderWidth: 1,
    flex: 1,
    minHeight: 88,
    justifyContent: 'center',
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.md,
    ...SHADOW,
  },
  optionCardActive: {
    backgroundColor: COLORS.primary,
  },
  optionCardPressed: {
    transform: [{scale: 0.98}],
  },
  optionLabel: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '800',
    marginTop: SPACING.sm,
  },
  optionLabelActive: {
    color: COLORS.white,
  },
  resultCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderColor: 'rgba(255, 255, 255, 0.82)',
    borderRadius: RADIUS.lg,
    borderWidth: 1,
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
    marginBottom: SPACING.lg,
  },
  winText: {
    color: COLORS.success,
  },
  loseText: {
    color: COLORS.danger,
  },
  drawText: {
    color: COLORS.primary,
  },
  choicesWrap: {
    flexDirection: 'row',
    gap: SPACING.md,
    justifyContent: 'space-between',
  },
  playerColumn: {
    flex: 1,
  },
  playerLabel: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.caption,
    fontWeight: '700',
    marginBottom: SPACING.sm,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  choiceBadge: {
    alignItems: 'center',
    backgroundColor: COLORS.secondary,
    borderRadius: RADIUS.md,
    minHeight: 124,
    justifyContent: 'center',
    padding: SPACING.md,
  },
  choiceBadgeHighlighted: {
    backgroundColor: COLORS.primary,
  },
  choiceBadgeText: {
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.body,
    fontWeight: '800',
    marginTop: SPACING.sm,
    textAlign: 'center',
  },
  choiceBadgeTextHighlighted: {
    color: COLORS.white,
  },
});

export default RockPaperScissorsScreen;
