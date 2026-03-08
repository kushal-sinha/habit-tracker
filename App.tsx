import React, { useState, useEffect, useRef } from "react";
import {
  StyleSheet,
  View,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Text,
  TouchableOpacity,
} from "react-native";
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
} from "@expo-google-fonts/inter";
import { Outfit_700Bold } from "@expo-google-fonts/outfit";
import { COLORS, SPACING, TYPOGRAPHY, RADIUS } from "./src/constants/theme";
import { Habit, UserStats } from "./src/types";
import ConfettiCannon from "react-native-confetti-cannon";
import { Plus } from "lucide-react-native";

// Components
import { Greeting } from "./src/components/Greeting";
import { LevelSystem } from "./src/components/LevelSystem";
import { CharacterAssistant } from "./src/components/CharacterAssistant";
import { HabitItem } from "./src/components/HabitItem";
import { ProgressRing } from "./src/components/ProgressRing";
import { ConsistencyHeatmap } from "./src/components/ConsistencyHeatmap";
import { CreateHabitModal } from "./src/components/CreateHabitModal";
import Animated, { FadeIn, SlideInDown } from "react-native-reanimated";

// Start with empty habits!
const INITIAL_HABITS: Habit[] = [];

const INITIAL_STATS: UserStats = {
  level: 1,
  xp: 0,
  xpToNextLevel: 1000,
  currentStreak: 0,
  bestStreak: 0,
};

// Demo mockup data for heatmap (Starts empty now)
const HEATMAP_DATA = new Array(28).fill(0);

export default function App() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Outfit_700Bold,
  });

  const [habits, setHabits] = useState<Habit[]>(INITIAL_HABITS);
  const [stats, setStats] = useState<UserStats>(INITIAL_STATS);
  const [characterState, setCharacterState] = useState<
    "idle" | "happy" | "sad"
  >("idle");
  const [isModalVisible, setIsModalVisible] = useState(false);
  const confettiRef = useRef<any>(null);

  const completedCount = habits.filter((h) => h.completed).length;
  const progress = habits.length === 0 ? 0 : completedCount / habits.length;

  // We use a ref to track if we've already incremented the daily streak today,
  // so we don't increment it multiple times if the user toggles things rapidly.
  const hasIncrementedDailyStreak = useRef(false);

  useEffect(() => {
    if (progress === 1 && habits.length > 0) {
      // All habits completed for the day!
      setCharacterState("happy");
      if (confettiRef.current) {
        confettiRef.current.start();
      }

      // Only increment overall streak once per "day" session
      if (!hasIncrementedDailyStreak.current) {
        setStats((s) => ({
          ...s,
          currentStreak: s.currentStreak + 1,
        }));
        hasIncrementedDailyStreak.current = true;
      }

      setTimeout(() => setCharacterState("idle"), 3000);
    } else if (progress < 1) {
      // If user unchecks a habit, they lose that day's complete status
      // In a real app with a DB, we'd handle "yesterday" vs "today" more robustly.
      hasIncrementedDailyStreak.current = false;
    }
  }, [progress, habits.length]);

  if (!fontsLoaded) {
    return <View style={styles.loadingContainer} />;
  }

  const handleToggleHabit = (id: string) => {
    setHabits((prev) =>
      prev.map((habit) => {
        if (habit.id === id) {
          const isCompleted = !habit.completed;

          // Trigger character reaction
          if (isCompleted) {
            setCharacterState("happy");
            setStats((s) => ({
              ...s,
              xp: Math.min(s.xp + 50, s.xpToNextLevel),
            }));
          } else {
            setStats((s) => ({ ...s, xp: Math.max(s.xp - 50, 0) }));
            setCharacterState("idle");
          }
          setTimeout(() => {
            // Reset to idle unless all are completed
            if (characterState !== "sad") {
              setCharacterState("idle");
            }
          }, 1500);

          return {
            ...habit,
            completed: isCompleted,
            streak: isCompleted
              ? habit.streak + 1
              : Math.max(habit.streak - 1, 0),
          };
        }
        return habit;
      }),
    );
  };

  const handleAddHabit = (title: string) => {
    const newHabit: Habit = {
      id: Date.now().toString(),
      title,
      completed: false,
      streak: 0,
    };
    setHabits((prev) => [...prev, newHabit]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Greeting streak={stats.currentStreak} />

        <CharacterAssistant state={progress === 1 ? "happy" : characterState} />

        <LevelSystem stats={stats} />

        <Animated.View entering={SlideInDown.delay(200).springify()}>
          <View style={styles.progressSection}>
            <View style={styles.progressInfo}>
              <Text style={styles.sectionTitle}>Daily Progress</Text>
              <Text style={styles.progressSubtitle}>
                {habits.length === 0
                  ? "Add your first habit!"
                  : `${completedCount} of ${habits.length} habits completed`}
              </Text>
            </View>
            <ProgressRing progress={progress} size={80} strokeWidth={8} />
          </View>

          <View style={styles.habitsHeader}>
            <Text style={styles.sectionTitle}>Today's Habits</Text>
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => setIsModalVisible(true)}
            >
              <Plus size={20} color={COLORS.background} />
            </TouchableOpacity>
          </View>

          <View style={styles.habitsList}>
            {habits.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyStateText}>
                  No habits yet. Let's build consistency!
                </Text>
              </View>
            ) : (
              habits.map((habit) => (
                <HabitItem
                  key={habit.id}
                  habit={habit}
                  onToggle={handleToggleHabit}
                />
              ))
            )}
          </View>
        </Animated.View>

        <Animated.View entering={FadeIn.delay(400)}>
          <ConsistencyHeatmap activityData={HEATMAP_DATA} />
        </Animated.View>

        {/* Extra padding at bottom for scroll comfort */}
        <View style={{ height: 80 }} />
      </ScrollView>

      {/* Confetti overlay */}
      <ConfettiCannon
        ref={confettiRef}
        count={200}
        origin={{ x: -10, y: 0 }}
        autoStart={false}
        fadeOut={true}
        colors={[COLORS.primaryStart, COLORS.primaryEnd, COLORS.accent]}
      />

      <CreateHabitModal
        visible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
        onAdd={handleAddHabit}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: SPACING.md,
  },
  sectionTitle: {
    fontFamily: TYPOGRAPHY.fontFamily.bold,
    fontSize: 20,
    color: COLORS.text,
  },
  progressSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: 16,
    marginBottom: SPACING.xl,
  },
  progressInfo: {
    flex: 1,
  },
  progressSubtitle: {
    fontFamily: TYPOGRAPHY.fontFamily.regular,
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  habitsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.md,
  },
  addButton: {
    backgroundColor: COLORS.accent,
    width: 32,
    height: 32,
    borderRadius: RADIUS.round,
    alignItems: "center",
    justifyContent: "center",
  },
  habitsList: {
    marginBottom: SPACING.xl,
  },
  emptyState: {
    padding: SPACING.xl,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: "#2d374880",
    borderStyle: "dashed",
  },
  emptyStateText: {
    color: COLORS.textSecondary,
    fontFamily: TYPOGRAPHY.fontFamily.medium,
    textAlign: "center",
  },
});
