import React, {useEffect, useRef, useState} from 'react';
import {
  Animated,
  Easing,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AppButton from '../components/AppButton';
import GameLogo from '../components/GameLogo';
import ScreenWrapper from '../components/ScreenWrapper';
import {COLORS, RADIUS, SHADOW, SPACING, TYPOGRAPHY} from '../utils/theme';

const STEPS = [
  {
    id: 'welcome',
    title: 'Four mini games, one polished hub',
    description:
      'Jump between quick arcade-style games with a cleaner UI, better motion, and tap-friendly controls.',
    icon: 'view-grid-plus-outline',
  },
  {
    id: 'play',
    title: 'Fast rounds with feedback',
    description:
      'Each game reacts with sound, animation, and stronger visual hierarchy so every round feels alive.',
    icon: 'motion-play-outline',
  },
  {
    id: 'start',
    title: 'Ready to play',
    description:
      'Start with luck, party picks, number puzzles, or a rock-paper-scissors battle and come back anytime.',
    icon: 'rocket-launch-outline',
  },
];

function OnboardingScreen({onFinish}) {
  const {width} = useWindowDimensions();
  const [stepIndex, setStepIndex] = useState(0);
  const fade = useRef(new Animated.Value(0)).current;
  const rise = useRef(new Animated.Value(24)).current;

  useEffect(() => {
    fade.setValue(0);
    rise.setValue(20);
    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 360,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(rise, {
        toValue: 0,
        duration: 360,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [fade, rise, stepIndex]);

  const currentStep = STEPS[stepIndex];
  const isLastStep = stepIndex === STEPS.length - 1;

  const handleNext = () => {
    if (isLastStep) {
      onFinish();
      return;
    }

    setStepIndex(current => current + 1);
  };

  return (
    <ScreenWrapper contentContainerStyle={styles.container}>
      <View style={styles.heroCard}>
        <View style={styles.heroGlow} />
        <GameLogo />
        <Text style={styles.heroText}>
          Your pocket-sized arcade with instant games and upgraded feedback.
        </Text>
      </View>

      <View style={styles.progressRow}>
        {STEPS.map((step, index) => (
          <View
            key={step.id}
            style={[
              styles.progressDot,
              index === stepIndex && styles.progressDotActive,
            ]}
          />
        ))}
      </View>

      <Animated.View
        style={[
          styles.stepCard,
          {
            minHeight: width > 400 ? 330 : 300,
            opacity: fade,
            transform: [{translateY: rise}],
          },
        ]}>
        <View style={styles.iconWrap}>
          <MaterialCommunityIcons
            color={COLORS.white}
            name={currentStep.icon}
            size={40}
          />
        </View>

        <Text style={styles.stepEyebrow}>{`Step ${stepIndex + 1}`}</Text>
        <Text style={styles.stepTitle}>{currentStep.title}</Text>
        <Text style={styles.stepDescription}>{currentStep.description}</Text>

        <View style={styles.featureRow}>
          <View style={styles.featureChip}>
            <MaterialCommunityIcons
              color={COLORS.primary}
              name="volume-high"
              size={18}
            />
            <Text style={styles.featureText}>Sound</Text>
          </View>
          <View style={styles.featureChip}>
            <MaterialCommunityIcons
              color={COLORS.primary}
              name="animation-play"
              size={18}
            />
            <Text style={styles.featureText}>Motion</Text>
          </View>
          <View style={styles.featureChip}>
            <MaterialCommunityIcons
              color={COLORS.primary}
              name="controller"
              size={18}
            />
            <Text style={styles.featureText}>Games</Text>
          </View>
        </View>
      </Animated.View>

      <View style={styles.actions}>
        {stepIndex > 0 ? (
          <AppButton
            label="Back"
            onPress={() => setStepIndex(current => current - 1)}
            style={styles.secondaryButton}
            variant="secondary"
          />
        ) : (
          <AppButton
            label="Skip"
            onPress={onFinish}
            style={styles.secondaryButton}
            variant="secondary"
          />
        )}
        <AppButton
          label={isLastStep ? 'Start Playing' : 'Continue'}
          onPress={handleNext}
          style={styles.primaryButton}
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
  },
  heroCard: {
    backgroundColor: COLORS.dark,
    borderRadius: RADIUS.lg,
    marginBottom: SPACING.xl,
    overflow: 'hidden',
    padding: SPACING.xl,
    position: 'relative',
    ...SHADOW,
  },
  heroGlow: {
    backgroundColor: 'rgba(0, 172, 193, 0.18)',
    borderRadius: 120,
    height: 160,
    position: 'absolute',
    right: -10,
    top: -20,
    width: 160,
  },
  heroText: {
    color: '#D3F5F8',
    fontSize: TYPOGRAPHY.body,
    lineHeight: 22,
    marginTop: SPACING.lg,
  },
  progressRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: SPACING.sm,
    justifyContent: 'center',
    marginBottom: SPACING.lg,
  },
  progressDot: {
    backgroundColor: 'rgba(0, 124, 145, 0.18)',
    borderRadius: 999,
    height: 10,
    width: 10,
  },
  progressDotActive: {
    backgroundColor: COLORS.primary,
    width: 30,
  },
  stepCard: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderColor: 'rgba(255,255,255,0.84)',
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    marginBottom: SPACING.xl,
    padding: SPACING.xl,
    ...SHADOW,
  },
  iconWrap: {
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: 28,
    height: 86,
    justifyContent: 'center',
    marginBottom: SPACING.lg,
    width: 86,
  },
  stepEyebrow: {
    color: COLORS.primary,
    fontSize: TYPOGRAPHY.caption,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: SPACING.xs,
    textTransform: 'uppercase',
  },
  stepTitle: {
    color: COLORS.textPrimary,
    fontSize: 28,
    fontWeight: '900',
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  stepDescription: {
    color: COLORS.textSecondary,
    fontSize: TYPOGRAPHY.body,
    lineHeight: 22,
    textAlign: 'center',
  },
  featureRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    justifyContent: 'center',
    marginTop: SPACING.xl,
  },
  featureChip: {
    alignItems: 'center',
    backgroundColor: COLORS.surfaceStrong,
    borderRadius: RADIUS.pill,
    flexDirection: 'row',
    gap: 6,
    paddingHorizontal: SPACING.md,
    paddingVertical: 10,
  },
  featureText: {
    color: COLORS.textPrimary,
    fontSize: 13,
    fontWeight: '800',
  },
  actions: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  secondaryButton: {
    flex: 1,
  },
  primaryButton: {
    flex: 1.4,
  },
});

export default OnboardingScreen;
