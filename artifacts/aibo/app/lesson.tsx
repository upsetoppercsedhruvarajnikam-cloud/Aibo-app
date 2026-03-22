import { Feather } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import * as Haptics from "expo-haptics";
import React, { useRef, useState } from "react";
import {
  Animated,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useApp } from "@/context/AppContext";
import { CURRICULUM, type LessonStep } from "@/constants/curriculum";
import { Colors } from "@/constants/colors";

function StepTypeLabel({ type }: { type: LessonStep["type"] }) {
  const map: Record<LessonStep["type"], { label: string; color: string }> = {
    hook: { label: "Hook", color: Colors.accent },
    concept: { label: "Concept", color: Colors.info },
    example: { label: "Example", color: Colors.xpPurple },
    fact: { label: "Fact", color: Colors.streakOrange },
    challenge: { label: "Challenge", color: Colors.primary },
  };
  const { label, color } = map[type];
  return (
    <View style={[styles.stepTypeTag, { backgroundColor: color + "20" }]}>
      <Text style={[styles.stepTypeText, { color }]}>{label}</Text>
    </View>
  );
}

export default function LessonScreen() {
  const { lessonId, classNum } = useLocalSearchParams<{
    lessonId: string;
    classNum: string;
  }>();
  const { strings } = useApp();
  const insets = useSafeAreaInsets();

  const cn = parseInt(classNum ?? "5");
  const curriculum = CURRICULUM[cn];
  const lesson = curriculum?.lessons.find((l) => l.id === lessonId);

  const [stepIndex, setStepIndex] = useState(0);
  const slideAnim = useRef(new Animated.Value(0)).current;

  if (!lesson) {
    return (
      <View style={styles.center}>
        <Text>Lesson not found</Text>
        <Pressable onPress={() => router.back()}>
          <Text>Go back</Text>
        </Pressable>
      </View>
    );
  }

  const step = lesson.steps[stepIndex];
  const total = lesson.steps.length;
  const progress = (stepIndex + 1) / total;
  const color = curriculum.color;

  function animateNext(forward: boolean) {
    slideAnim.setValue(forward ? 30 : -30);
    Animated.spring(slideAnim, {
      toValue: 0,
      tension: 80,
      friction: 10,
      useNativeDriver: true,
    }).start();
  }

  function handleNext() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (stepIndex < total - 1) {
      animateNext(true);
      setStepIndex((i) => i + 1);
    } else {
      router.replace({
        pathname: "/quiz",
        params: { lessonId, classNum },
      });
    }
  }

  function handlePrev() {
    if (stepIndex === 0) {
      router.back();
      return;
    }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    animateNext(false);
    setStepIndex((i) => i - 1);
  }

  const isLast = stepIndex === total - 1;

  return (
    <View
      style={[
        styles.container,
        { paddingTop: Platform.OS === "web" ? 67 : insets.top },
      ]}
    >
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={handlePrev} style={styles.backBtn}>
          <Feather name="arrow-left" size={22} color={Colors.text} />
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={styles.lessonTitle} numberOfLines={1}>
            {lesson.title}
          </Text>
          <Text style={styles.stepCounter}>
            {stepIndex + 1} / {total}
          </Text>
        </View>
        <View style={[styles.xpBadge, { backgroundColor: color + "20" }]}>
          <Feather name="star" size={13} color={color} />
          <Text style={[styles.xpText, { color }]}>{lesson.xp}</Text>
        </View>
      </View>

      {/* Progress bar */}
      <View style={styles.progressBar}>
        <Animated.View
          style={[
            styles.progressFill,
            { width: `${progress * 100}%` as any, backgroundColor: color },
          ]}
        />
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 80 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={[
            styles.card,
            { transform: [{ translateX: slideAnim }] },
          ]}
        >
          <StepTypeLabel type={step.type} />
          {step.emoji && <Text style={styles.emoji}>{step.emoji}</Text>}
          <Text style={styles.stepTitle}>{step.title}</Text>
          <Text style={styles.stepBody}>{step.body}</Text>
        </Animated.View>

        {/* Step indicators */}
        <View style={styles.dots}>
          {lesson.steps.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                i <= stepIndex && { backgroundColor: color },
                i === stepIndex && { width: 20 },
              ]}
            />
          ))}
        </View>
      </ScrollView>

      {/* Next button */}
      <View
        style={[
          styles.footer,
          { paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 16 },
        ]}
      >
        <Pressable
          style={({ pressed }) => [
            styles.nextBtn,
            { backgroundColor: color, opacity: pressed ? 0.9 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] },
          ]}
          onPress={handleNext}
        >
          <Text style={styles.nextBtnText}>
            {isLast ? strings.quizTime : strings.nextBtn}
          </Text>
          <Feather name={isLast ? "help-circle" : "arrow-right"} size={20} color="#FFF" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 10,
  },
  backBtn: { padding: 6 },
  headerCenter: { flex: 1 },
  lessonTitle: {
    fontSize: 15,
    fontFamily: "Inter_700Bold",
    color: Colors.text,
  },
  stepCounter: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    color: Colors.textSecondary,
  },
  xpBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  xpText: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
  },
  progressBar: {
    height: 6,
    backgroundColor: Colors.borderLight,
    marginHorizontal: 16,
    borderRadius: 3,
    overflow: "hidden",
    marginBottom: 4,
  },
  progressFill: {
    height: "100%",
    borderRadius: 3,
  },
  scroll: {
    paddingHorizontal: 20,
    paddingTop: 12,
    gap: 24,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: 24,
    gap: 14,
  },
  stepTypeTag: {
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: "flex-start",
  },
  stepTypeText: {
    fontSize: 12,
    fontFamily: "Inter_700Bold",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  emoji: {
    fontSize: 48,
    textAlign: "center",
  },
  stepTitle: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    color: Colors.text,
    lineHeight: 30,
  },
  stepBody: {
    fontSize: 16,
    fontFamily: "Inter_400Regular",
    color: Colors.text,
    lineHeight: 26,
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.borderLight,
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 8,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },
  nextBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 16,
    gap: 8,
    marginTop: 8,
    marginBottom: 4,
  },
  nextBtnText: {
    fontSize: 17,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
  },
});
