import React, { useEffect, useRef } from "react";
import {
  Animated,
  Easing,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import GameCard from "../components/GameCard";
import GameLogo from "../components/GameLogo";
import InfoChip from "../components/InfoChip";
import ScreenWrapper from "../components/ScreenWrapper";
import { GAME_CARDS } from "../utils/gameData";
import { COLORS, RADIUS, SHADOW, SPACING, TYPOGRAPHY } from "../utils/theme";

function HomeScreen({ navigation }) {
  const { width } = useWindowDimensions();
  const isTwoColumnLayout = width >= 360;
  const cardWidth = isTwoColumnLayout
    ? (width - SPACING.lg * 2 - SPACING.md) / 2
    : width - SPACING.lg * 2;
  const heroFade = useRef(new Animated.Value(0)).current;
  const heroLift = useRef(new Animated.Value(24)).current;
  const cardsFade = useRef(new Animated.Value(0)).current;
  const cardsLift = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(heroFade, {
          toValue: 1,
          duration: 450,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(heroLift, {
          toValue: 0,
          duration: 450,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(cardsFade, {
          toValue: 1,
          duration: 420,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(cardsLift, {
          toValue: 0,
          duration: 420,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, [cardsFade, cardsLift, heroFade, heroLift]);

  return (
    <ScreenWrapper>
      <Animated.View
        style={[
          styles.heroCard,
          {
            opacity: heroFade,
            transform: [{ translateY: heroLift }],
          },
        ]}
      >
        <View style={styles.heroGlow} />
        <View style={styles.logoRow}>
          <GameLogo compact />
        </View>
        <Text style={styles.kicker}>Arcade Collection</Text>
        <Text style={styles.title}>Mini Games Hub</Text>
        <Text style={styles.subtitle}>
          Four quick-hit games with arcade-inspired panels, richer motion, and
          polished controls built for short sessions.
        </Text>
        <View style={styles.statsRow}>
          <InfoChip label="Games" value="4" />
          <InfoChip label="Style" value="Arcade" />
          <InfoChip label="Rounds" value="Fast" />
        </View>
      </Animated.View>

      <Animated.View
        style={[
          styles.grid,
          {
            opacity: cardsFade,
            transform: [{ translateY: cardsLift }],
          },
        ]}
      >
        {GAME_CARDS.map((game) => (
          <GameCard
            key={game.id}
            accent={game.accent}
            description={game.description}
            icon={game.icon}
            meta={game.meta}
            onPress={() => navigation.navigate(game.route)}
            title={game.title}
            width={cardWidth}
          />
        ))}
      </Animated.View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    backgroundColor: COLORS.dark,
    borderRadius: RADIUS.lg,
    marginBottom: SPACING.xl,
    overflow: "hidden",
    padding: SPACING.xl,
    position: "relative",
    ...SHADOW,
  },
  heroGlow: {
    backgroundColor: "rgba(0, 172, 193, 0.22)",
    borderRadius: 180,
    height: 180,
    position: "absolute",
    right: -20,
    top: -30,
    width: 180,
  },
  kicker: {
    color: "#91EAF2",
    fontSize: TYPOGRAPHY.caption,
    fontWeight: "800",
    letterSpacing: 1.2,
    marginBottom: SPACING.sm,
    textTransform: "uppercase",
  },
  title: {
    color: COLORS.white,
    fontSize: TYPOGRAPHY.hero,
    fontWeight: "900",
    marginBottom: SPACING.xs,
  },
  subtitle: {
    color: "#D7F6FA",
    fontSize: TYPOGRAPHY.body,
    lineHeight: 22,
  },
  logoRow: {
    marginBottom: SPACING.md,
  },
  statsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.sm,
    marginTop: SPACING.xl,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.md,
    justifyContent: "space-between",
  },
});

export default HomeScreen;
