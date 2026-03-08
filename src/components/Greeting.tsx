import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS, TYPOGRAPHY, SPACING, RADIUS } from "../constants/theme";
import Animated, { FadeInDown } from "react-native-reanimated";

interface GreetingProps {
  streak: number;
}

export const Greeting: React.FC<GreetingProps> = ({ streak }) => {
  return (
    <Animated.View
      entering={FadeInDown.delay(100).springify()}
      style={styles.container}
    >
      <View>
        <Text style={styles.greeting}>Good evening 👋</Text>
        <Text style={styles.subtitle}>Ready to continue your streak?</Text>
      </View>
      <LinearGradient
        colors={[COLORS.primaryStart, COLORS.primaryEnd]}
        style={styles.streakBadge}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={styles.streakIcon}>🔥</Text>
        <Text style={styles.streakText}>{streak} Day Streak</Text>
      </LinearGradient>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.xl,
  },
  greeting: {
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    fontSize: 24,
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  subtitle: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  streakBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.round,
  },
  streakIcon: {
    fontSize: 16,
    marginRight: 4,
  },
  streakText: {
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    fontSize: 14,
    color: COLORS.text,
  },
});
