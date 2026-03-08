import React, { useEffect } from "react";
import { View, StyleSheet, Text } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
  withSpring,
} from "react-native-reanimated";
import { Bot, Sparkles, Frown } from "lucide-react-native";
import { COLORS, RADIUS, SPACING } from "../constants/theme";

interface CharacterAssistantProps {
  state: "idle" | "happy" | "sad";
}

export const CharacterAssistant: React.FC<CharacterAssistantProps> = ({
  state,
}) => {
  const floatY = useSharedValue(0);
  const scale = useSharedValue(1);
  const rotation = useSharedValue(0);

  useEffect(() => {
    // Idle animation: constant floating
    floatY.value = withRepeat(
      withTiming(15, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
      -1,
      true,
    );

    if (state === "happy") {
      // Happy jump and spin
      scale.value = withSequence(
        withTiming(1.2, { duration: 200 }),
        withTiming(1, { duration: 200 }),
      );
      rotation.value = withSequence(
        withTiming(-10, { duration: 100 }),
        withTiming(20, { duration: 200 }),
        withTiming(0, { duration: 100 }),
      );
    } else if (state === "sad") {
      // Sad droop
      scale.value = withSpring(0.9);
      rotation.value = withTiming(15, { duration: 300 });
    } else {
      scale.value = withSpring(1);
      rotation.value = withSpring(0);
    }
  }, [state, floatY, scale, rotation]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateY: floatY.value },
        { scale: scale.value },
        { rotateZ: `${rotation.value}deg` },
      ],
    };
  });

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.characterBody, animatedStyle]}>
        {state === "sad" ? (
          <Frown size={48} color={COLORS.background} />
        ) : state === "happy" ? (
          <Sparkles size={48} color={COLORS.background} />
        ) : (
          <Bot size={48} color={COLORS.background} />
        )}
      </Animated.View>
      <View style={styles.shadow} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    height: 120,
    marginBottom: SPACING.xl,
  },
  characterBody: {
    backgroundColor: COLORS.accent,
    width: 80,
    height: 80,
    borderRadius: RADIUS.round,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
    zIndex: 2,
  },
  shadow: {
    width: 40,
    height: 8,
    backgroundColor: "#00000080",
    borderRadius: 100,
    marginTop: 20,
    transform: [{ scaleX: 1.5 }],
    opacity: 0.5,
  },
});
