import React from "react";
import { View, Text, StyleSheet, Pressable } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  interpolateColor,
} from "react-native-reanimated";
import { Check } from "lucide-react-native";
import { COLORS, TYPOGRAPHY, SPACING, RADIUS } from "../constants/theme";
import { Habit } from "../types";

interface HabitItemProps {
  habit: Habit;
  onToggle: (id: string) => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const HabitItem: React.FC<HabitItemProps> = ({ habit, onToggle }) => {
  const scale = useSharedValue(1);
  const checked = useSharedValue(habit.completed ? 1 : 0);

  const onPressIn = () => {
    scale.value = withSpring(0.95);
  };

  const onPressOut = () => {
    scale.value = withSpring(1);
  };

  const handleToggle = () => {
    onToggle(habit.id);
    checked.value = withTiming(habit.completed ? 0 : 1, { duration: 300 });
  };

  const animatedContainerStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      checked.value,
      [0, 1],
      [COLORS.surface, "#1c193880"],
    );
    const borderColor = interpolateColor(
      checked.value,
      [0, 1],
      [COLORS.border, COLORS.accent],
    );

    return {
      transform: [{ scale: scale.value }],
      backgroundColor,
      borderColor,
    };
  });

  const animatedTextStyle = useAnimatedStyle(() => {
    const color = interpolateColor(
      checked.value,
      [0, 1],
      [COLORS.text, COLORS.textSecondary],
    );
    return {
      color,
      textDecorationLine: checked.value > 0.5 ? "line-through" : "none",
    };
  });

  const animatedCheckboxStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      checked.value,
      [0, 1],
      ["transparent", COLORS.accent],
    );
    return {
      backgroundColor,
    };
  });

  return (
    <AnimatedPressable
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      onPress={handleToggle}
      style={[styles.container, animatedContainerStyle]}
    >
      <View style={styles.leftContent}>
        <Animated.View style={[styles.checkbox, animatedCheckboxStyle]}>
          {habit.completed && (
            <Check size={14} color={COLORS.background} strokeWidth={3} />
          )}
        </Animated.View>
        <Animated.Text style={[styles.title, animatedTextStyle]}>
          {habit.title}
        </Animated.Text>
      </View>
      <View style={styles.streakContainer}>
        <Text style={styles.streakIcon}>🔥</Text>
        <Text style={styles.streakText}>{habit.streak}</Text>
      </View>
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: SPACING.md,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    marginBottom: SPACING.sm,
  },
  leftContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: RADIUS.round,
    borderWidth: 2,
    borderColor: COLORS.accent,
    marginRight: SPACING.md,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 16,
  },
  streakContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#00000030",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: RADIUS.round,
  },
  streakIcon: {
    fontSize: 12,
    marginRight: 4,
  },
  streakText: {
    color: COLORS.accent,
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    fontSize: 12,
  },
});
