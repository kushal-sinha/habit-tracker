import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import Animated, {
  FadeIn,
  FadeOut,
  SlideInDown,
  SlideOutDown,
} from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { X } from "lucide-react-native";
import { COLORS, TYPOGRAPHY, SPACING, RADIUS } from "../constants/theme";

interface CreateHabitModalProps {
  visible: boolean;
  onClose: () => void;
  onAdd: (title: string) => void;
}

export const CreateHabitModal: React.FC<CreateHabitModalProps> = ({
  visible,
  onClose,
  onAdd,
}) => {
  const [habitName, setHabitName] = useState("");

  if (!visible) return null;

  const handleAdd = () => {
    if (habitName.trim().length > 0) {
      onAdd(habitName.trim());
      setHabitName("");
      onClose();
    }
  };

  return (
    <Animated.View
      entering={FadeIn.duration(200)}
      exiting={FadeOut.duration(200)}
      style={styles.overlay}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        <Animated.View
          entering={SlideInDown.springify().damping(20).stiffness(200)}
          exiting={SlideOutDown.duration(200)}
          style={styles.modalContent}
        >
          <View style={styles.header}>
            <Text style={styles.title}>New Habit</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <X color={COLORS.textSecondary} size={24} />
            </TouchableOpacity>
          </View>

          <TextInput
            style={styles.input}
            placeholder="e.g. Read 20 pages..."
            placeholderTextColor={COLORS.textSecondary}
            value={habitName}
            onChangeText={setHabitName}
            autoFocus
            maxLength={40}
          />

          <TouchableOpacity
            onPress={handleAdd}
            disabled={habitName.trim().length === 0}
            activeOpacity={0.8}
            style={styles.buttonContainer}
          >
            <LinearGradient
              colors={
                habitName.trim().length > 0
                  ? [COLORS.primaryStart, COLORS.primaryEnd]
                  : [COLORS.border, COLORS.border]
              }
              style={styles.buttonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text
                style={[
                  styles.buttonText,
                  { opacity: habitName.trim().length > 0 ? 1 : 0.5 },
                ]}
              >
                Create Habit
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>
      </KeyboardAvoidingView>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "flex-end",
    zIndex: 1000,
  },
  keyboardView: {
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: RADIUS.xl,
    borderTopRightRadius: RADIUS.xl,
    padding: SPACING.xl,
    paddingBottom: Platform.OS === "ios" ? 40 : SPACING.xl,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.lg,
  },
  title: {
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    fontSize: 24,
    color: COLORS.text,
  },
  closeButton: {
    padding: SPACING.xs,
  },
  input: {
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
    color: COLORS.text,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    fontSize: 16,
    padding: SPACING.md,
    marginBottom: SPACING.xl,
  },
  buttonContainer: {
    borderRadius: RADIUS.md,
    overflow: "hidden",
  },
  buttonGradient: {
    paddingVertical: SPACING.md,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: COLORS.text,
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    fontSize: 16,
  },
});
