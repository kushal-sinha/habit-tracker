import React from "react";
import { View, StyleSheet, Text } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { COLORS, SPACING, RADIUS, TYPOGRAPHY } from "../constants/theme";

interface ConsistencyHeatmapProps {
  activityData: number[]; // Array of exactly 28 days (4 weeks) for demo purposes, values 0-3
}

export const ConsistencyHeatmap: React.FC<ConsistencyHeatmapProps> = ({
  activityData,
}) => {
  const getColor = (level: number) => {
    switch (level) {
      case 0:
        return "#1c1938"; // No activity, surface color
      case 1:
        return "#00ff8740"; // Low activity
      case 2:
        return "#00ff8780"; // Medium activity
      case 3:
        return COLORS.accent; // High activity
      default:
        return "#1c1938";
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Consistency (Last 4 Weeks)</Text>
      <View style={styles.grid}>
        {activityData.map((level, index) => (
          <Animated.View
            entering={FadeIn.delay(index * 10)}
            key={index}
            style={[styles.square, { backgroundColor: getColor(level) }]}
          />
        ))}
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
  title: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: SPACING.md,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  square: {
    width: 24,
    height: 24,
    borderRadius: 4,
  },
});
