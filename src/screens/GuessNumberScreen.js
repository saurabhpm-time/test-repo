import React, {useEffect, useMemo, useRef, useState} from 'react';
import {Animated, StyleSheet, Text, TextInput, View} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AppButton from '../components/AppButton';
import GameHero from '../components/GameHero';
import ScreenWrapper from '../components/ScreenWrapper';
import {randomInteger} from '../utils/gameHelpers';
import {playSound, SOUND_KEYS} from '../utils/soundEffects';
import {COLORS, RADIUS, SHADOW, SPACING, TYPOGRAPHY} from '../utils/theme';

function GuessNumberScreen() {
  const [targetNumber, setTargetNumber] = useState(() => randomInteger(1, 100));
  const [guess, setGuess] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState('Enter a number between 1 and 100.');
  const [statusColor, setStatusColor] = useState(COLORS.textSecondary);
  const feedbackScale = useRef(new Animated.Value(1)).current;

  const hasWon = useMemo(() => feedback === 'Correct!', [feedback]);

  useEffect(() => {
    feedbackScale.setValue(0.96);
    Animated.spring(feedbackScale, {
      toValue: 1,
      friction: 5,
      tension: 80,
      useNativeDriver: true,
    }).start();
  }, [feedback, feedbackScale]);

  const handleCheckGuess = () => {
    const parsedGuess = Number(guess);

    if (!Number.isInteger(parsedGuess) || parsedGuess < 1 || parsedGuess > 100) {
      setFeedback('Please enter a whole number from 1 to 100.');
      setStatusColor(COLORS.warning);
      playSound(SOUND_KEYS.guessHint, {volume: 0.38, speed: 0.92});
      return;
    }

    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);

    if (parsedGuess === targetNumber) {
      setFeedback('Correct!');
      setStatusColor(COLORS.success);
      playSound(SOUND_KEYS.guessWin, {volume: 0.65});
      return;
    }

    if (parsedGuess > targetNumber) {
      setFeedback('Too High');
      setStatusColor(COLORS.danger);
      playSound(SOUND_KEYS.guessHint, {volume: 0.4, speed: 0.95});
      return;
    }

    setFeedback('Too Low');
    setStatusColor(COLORS.primary);
    playSound(SOUND_KEYS.guessHint, {volume: 0.4, speed: 1.08});
  };

  const handleReset = () => {
    setTargetNumber(randomInteger(1, 100));
    setGuess('');
    setAttempts(0);
    setFeedback('Enter a number between 1 and 100.');
    setStatusColor(COLORS.textSecondary);
  };

  return (
    <ScreenWrapper contentContainerStyle={styles.container}>
      <GameHero
        description="Read the clue, tighten the range, and chase the secret number in as few moves as possible."
        eyebrow="Puzzle Game"
        icon="numeric"
        title="Track the hidden number"
      />

      <View style={styles.inputCard}>
        <Text style={styles.label}>Your Guess</Text>
        <TextInput
          keyboardType="number-pad"
          maxLength={3}
          onChangeText={setGuess}
          placeholder="e.g. 42"
          placeholderTextColor={COLORS.textSecondary}
          style={styles.input}
          value={guess}
        />

        <Animated.View
          style={[styles.feedbackCard, {transform: [{scale: feedbackScale}]}]}>
          <MaterialCommunityIcons
            color={statusColor}
            name={hasWon ? 'check-decagram' : 'lightbulb-on-outline'}
            size={22}
          />
          <Text style={[styles.feedback, {color: statusColor}]}>{feedback}</Text>
        </Animated.View>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{attempts}</Text>
            <Text style={styles.statLabel}>Attempts</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>{hasWon ? 'Yes' : 'No'}</Text>
            <Text style={styles.statLabel}>Solved</Text>
          </View>
        </View>
      </View>

      <View style={styles.buttonGroup}>
        <AppButton label="Check Guess" onPress={handleCheckGuess} />
        <AppButton label="Reset Game" onPress={handleReset} variant="secondary" />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
  },
  inputCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderColor: 'rgba(255, 255, 255, 0.82)',
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    marginBottom: SPACING.xl,
    padding: SPACING.xl,
    ...SHADOW,
  },
  label: {
    color: COLORS.textPrimary,
    fontSize: TYPOGRAPHY.caption,
    fontWeight: '700',
    marginBottom: SPACING.sm,
    textTransform: 'uppercase',
  },
  input: {
    backgroundColor: COLORS.surfaceStrong,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    color: COLORS.textPrimary,
    fontSize: 26,
    fontWeight: '800',
    marginBottom: SPACING.lg,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    textAlign: 'center',
  },
  feedbackCard: {
    alignItems: 'center',
    backgroundColor: 'rgba(224, 247, 250, 0.9)',
    borderRadius: RADIUS.md,
    flexDirection: 'row',
    gap: SPACING.xs,
    marginBottom: SPACING.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
  },
  feedback: {
    fontSize: 18,
    fontWeight: '800',
  },
  statsRow: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  statBox: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    flex: 1,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
  },
  statValue: {
    color: COLORS.textPrimary,
    fontSize: 24,
    fontWeight: '900',
    marginBottom: SPACING.sm,
  },
  statLabel: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.caption,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  buttonGroup: {
    gap: SPACING.md,
  },
});

export default GuessNumberScreen;
