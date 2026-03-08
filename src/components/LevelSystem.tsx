import React, { useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from "react-native-reanimated";
import { Star } from "lucide-react-native";
import { COLORS, TYPOGRAPHY, SPACING, RADIUS } from "../constants/theme";
import { UserStats } from "../types";

interface LevelSystemProps {
  stats: UserStats;
}

export const LevelSystem: React.FC<LevelSystemProps> = ({ stats }) => {
  const progressRatio = stats.xp / stats.xpToNextLevel;
  const animatedWidth = useSharedValue(0);

  useEffect(() => {
    animatedWidth.value = withTiming(progressRatio, { duration: 800 });
  }, [progressRatio, animatedWidth]);

  const progressStyle = useAnimatedStyle(() => {
    return {
      width: `${animatedWidth.value * 100}%`,
    };
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.levelBadge}>
          <Star size={16} color={COLORS.background} fill={COLORS.background} />
          <Text style={styles.levelText}>Lvl {stats.level}</Text>
        </View>
        <Text style={styles.xpText}>
          {stats.xp} / {stats.xpToNextLevel} XP
        </Text>
      </View>

      <View style={styles.progressTrack}>
        <Animated.View style={[styles.progressBar, progressStyle]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: RADIUS.lg,
    marginBottom: SPACING.xl,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.sm,
  },
  levelBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.accent,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.round,
  },
  levelText: {
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    fontSize: 14,
    color: COLORS.background,
    marginLeft: 4,
  },
  xpText: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  progressTrack: {
    height: 8,
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.round,
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    backgroundColor: COLORS.primaryStart,
    borderRadius: RADIUS.round,
  },
});
