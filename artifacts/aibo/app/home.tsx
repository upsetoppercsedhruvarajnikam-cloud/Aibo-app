import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";
import React from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useApp } from "@/context/AppContext";
import { CURRICULUM } from "@/constants/curriculum";
import { Colors } from "@/constants/colors";

export default function HomeScreen() {
  const { state, strings, isLessonComplete } = useApp();
  const insets = useSafeAreaInsets();

  const classNum = state.selectedClass ?? 5;
  const curriculum = CURRICULUM[classNum];
  const color = curriculum.color;
  const goalMax = 3;
  const goalPct = Math.min(state.dailyGoalProgress / goalMax, 1);

  function openLesson(lessonId: string) {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push({ pathname: "/lesson", params: { lessonId, classNum: String(classNum) } });
  }

  return (
    <View
      style={[
        styles.container,
        { paddingTop: Platform.OS === "web" ? 67 : insets.top },
      ]}
    >
      {/* Header */}
      <View style={styles.topBar}>
        <View style={styles.logoSmall}>
          <Text style={styles.logoText}>aibo</Text>
        </View>
        <Pressable onPress={() => router.push("/settings")} style={styles.settingsBtn}>
          <Feather name="settings" size={22} color={Colors.textSecondary} />
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 24 },
        ]}
      >
        {/* Stats row */}
        <View style={styles.statsRow}>
          <View style={[styles.statCard, { backgroundColor: Colors.streakOrange + "18" }]}>
            <Feather name="zap" size={20} color={Colors.streakOrange} />
            <Text style={[styles.statNum, { color: Colors.streakOrange }]}>
              {state.streak}
            </Text>
            <Text style={styles.statLabel}>{strings.streakLabel}</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: Colors.xpPurple + "18" }]}>
            <Feather name="star" size={20} color={Colors.xpPurple} />
            <Text style={[styles.statNum, { color: Colors.xpPurple }]}>
              {state.totalXP}
            </Text>
            <Text style={styles.statLabel}>{strings.xpLabel}</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: color + "18" }]}>
            <Feather name="book-open" size={20} color={color} />
            <Text style={[styles.statNum, { color }]}>
              {state.completedLessons.length}
            </Text>
            <Text style={styles.statLabel}>{strings.lesson + "s"}</Text>
          </View>
        </View>

        {/* Daily goal */}
        <View style={styles.goalCard}>
          <View style={styles.goalHeader}>
            <Text style={styles.goalTitle}>{strings.dailyGoal}</Text>
            <Text style={styles.goalCount}>
              {state.dailyGoalProgress}/{goalMax}
            </Text>
          </View>
          <View style={styles.goalBar}>
            <View
              style={[styles.goalFill, { width: `${goalPct * 100}%` as any, backgroundColor: color }]}
            />
          </View>
        </View>

        {/* Class badge */}
        <View style={[styles.classBadge, { backgroundColor: color }]}>
          <Text style={styles.classBadgeText}>
            {strings.classLabel} {classNum} — {curriculum.subtitle}
          </Text>
        </View>

        {/* Lessons */}
        <Text style={styles.sectionTitle}>{strings.homeTitle}</Text>
        <Text style={styles.sectionSub}>{strings.homeSubtitle}</Text>

        <View style={styles.lessonList}>
          {curriculum.lessons.map((lesson, index) => {
            const done = isLessonComplete(lesson.id);
            const prevDone = index === 0 || isLessonComplete(curriculum.lessons[index - 1].id);
            const locked = !prevDone && index > 0;

            return (
              <Pressable
                key={lesson.id}
                style={({ pressed }) => [
                  styles.lessonCard,
                  done && styles.lessonCardDone,
                  locked && styles.lessonCardLocked,
                  { opacity: pressed && !locked ? 0.85 : 1 },
                ]}
                onPress={() => !locked && openLesson(lesson.id)}
                disabled={locked}
              >
                <View
                  style={[
                    styles.lessonIcon,
                    {
                      backgroundColor: done
                        ? Colors.primary
                        : locked
                        ? Colors.borderLight
                        : color + "20",
                    },
                  ]}
                >
                  <Feather
                    name={
                      done
                        ? "check-circle"
                        : locked
                        ? "lock"
                        : (lesson.icon as any)
                    }
                    size={22}
                    color={done ? "#FFFFFF" : locked ? Colors.textTertiary : color}
                  />
                </View>
                <View style={styles.lessonInfo}>
                  <Text
                    style={[
                      styles.lessonTitle,
                      locked && { color: Colors.textTertiary },
                    ]}
                  >
                    {lesson.title}
                  </Text>
                  <Text style={styles.lessonSub}>{lesson.subtitle}</Text>
                </View>
                <View style={styles.lessonRight}>
                  <View style={[styles.xpBadge, { backgroundColor: color + "20" }]}>
                    <Text style={[styles.xpBadgeText, { color }]}>
                      +{lesson.xp} XP
                    </Text>
                  </View>
                  {!locked && (
                    <Feather
                      name="chevron-right"
                      size={18}
                      color={Colors.textTertiary}
                    />
                  )}
                </View>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  logoSmall: {
    backgroundColor: Colors.primary,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  logoText: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
  },
  settingsBtn: {
    padding: 6,
  },
  scroll: {
    paddingHorizontal: 20,
    paddingTop: 8,
    gap: 16,
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
  },
  statCard: {
    flex: 1,
    borderRadius: 14,
    padding: 12,
    alignItems: "center",
    gap: 4,
  },
  statNum: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
  },
  statLabel: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    color: Colors.textSecondary,
    textAlign: "center",
  },
  goalCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    gap: 10,
  },
  goalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  goalTitle: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    color: Colors.text,
  },
  goalCount: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
    color: Colors.textSecondary,
  },
  goalBar: {
    height: 8,
    backgroundColor: Colors.borderLight,
    borderRadius: 4,
    overflow: "hidden",
  },
  goalFill: {
    height: "100%",
    borderRadius: 4,
  },
  classBadge: {
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  classBadgeText: {
    fontSize: 14,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
    textAlign: "center",
  },
  sectionTitle: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    color: Colors.text,
    marginTop: 4,
  },
  sectionSub: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    color: Colors.textSecondary,
    marginTop: -8,
  },
  lessonList: {
    gap: 12,
    paddingBottom: 8,
  },
  lessonCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 14,
    gap: 14,
    borderWidth: 1.5,
    borderColor: Colors.borderLight,
  },
  lessonCardDone: {
    borderColor: Colors.primary + "50",
    backgroundColor: Colors.primaryLight + "30",
  },
  lessonCardLocked: {
    opacity: 0.55,
  },
  lessonIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  lessonInfo: { flex: 1, gap: 3 },
  lessonTitle: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    color: Colors.text,
  },
  lessonSub: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    color: Colors.textSecondary,
  },
  lessonRight: {
    alignItems: "flex-end",
    gap: 6,
  },
  xpBadge: {
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  xpBadgeText: {
    fontSize: 11,
    fontFamily: "Inter_700Bold",
  },
});
