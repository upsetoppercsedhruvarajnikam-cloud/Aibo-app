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
import { CURRICULUM } from "@/constants/curriculum";
import { Colors } from "@/constants/colors";

export default function QuizScreen() {
  const { lessonId, classNum } = useLocalSearchParams<{
    lessonId: string;
    classNum: string;
  }>();
  const { strings, completeLesson } = useApp();
  const insets = useSafeAreaInsets();

  const cn = parseInt(classNum ?? "5");
  const curriculum = CURRICULUM[cn];
  const lesson = curriculum?.lessons.find((l) => l.id === lessonId);

  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const feedbackAnim = useRef(new Animated.Value(0)).current;

  if (!lesson) {
    return (
      <View style={styles.center}>
        <Text>Quiz not found</Text>
        <Pressable onPress={() => router.back()}>
          <Text>Go back</Text>
        </Pressable>
      </View>
    );
  }

  const quiz = lesson.quiz;
  const question = quiz[qIndex];
  const total = quiz.length;
  const color = curriculum.color;
  const progress = (qIndex + 1) / total;

  function handleAnswer(idx: number) {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    const isCorrect = idx === question.correctIndex;
    if (isCorrect) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setCorrectCount((c) => c + 1);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
    Animated.spring(feedbackAnim, {
      toValue: 1,
      tension: 60,
      friction: 8,
      useNativeDriver: true,
    }).start();
  }

  function handleNext() {
    if (!answered) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (qIndex < total - 1) {
      setQIndex((i) => i + 1);
      setSelected(null);
      setAnswered(false);
      feedbackAnim.setValue(0);
    } else {
      completeLesson(lessonId!, lesson.xp);
      const totalCorrect = correctCount + (selected === question.correctIndex ? 1 : 0);
      const finalCorrect = selected === question.correctIndex ? correctCount + 1 : correctCount;
      router.replace({
        pathname: "/reward",
        params: {
          lessonId,
          classNum,
          xp: String(lesson.xp),
          score: String(finalCorrect),
          total: String(total),
        },
      });
    }
  }

  function getOptionStyle(idx: number) {
    if (!answered) return styles.option;
    if (idx === question.correctIndex) return [styles.option, styles.optionCorrect];
    if (idx === selected && idx !== question.correctIndex)
      return [styles.option, styles.optionWrong];
    return [styles.option, styles.optionDim];
  }

  function getOptionTextStyle(idx: number) {
    if (!answered) return styles.optionText;
    if (idx === question.correctIndex) return [styles.optionText, styles.optionTextCorrect];
    if (idx === selected && idx !== question.correctIndex)
      return [styles.optionText, styles.optionTextWrong];
    return [styles.optionText, styles.optionTextDim];
  }

  return (
    <View
      style={[
        styles.container,
        { paddingTop: Platform.OS === "web" ? 67 : insets.top },
      ]}
    >
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="x" size={22} color={Colors.text} />
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>{strings.quizTime}</Text>
          <Text style={styles.qCounter}>
            {qIndex + 1} / {total}
          </Text>
        </View>
        <View style={[styles.xpBadge, { backgroundColor: color + "20" }]}>
          <Feather name="star" size={13} color={color} />
          <Text style={[styles.xpText, { color }]}>{lesson.xp}</Text>
        </View>
      </View>

      {/* Progress */}
      <View style={styles.progressBar}>
        <View
          style={[styles.progressFill, { width: `${progress * 100}%` as any, backgroundColor: color }]}
        />
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 80 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Question */}
        <View style={styles.questionCard}>
          <Text style={styles.question}>{question.question}</Text>
        </View>

        {/* Options */}
        <View style={styles.optionsList}>
          {question.options.map((opt, idx) => (
            <Pressable
              key={idx}
              style={({ pressed }) => [
                ...getOptionStyle(idx),
                { opacity: answered ? 1 : pressed ? 0.85 : 1 },
              ]}
              onPress={() => handleAnswer(idx)}
              disabled={answered}
            >
              <View style={styles.optionLetter}>
                <Text style={styles.optionLetterText}>
                  {["A", "B", "C", "D"][idx]}
                </Text>
              </View>
              <Text style={getOptionTextStyle(idx)}>{opt}</Text>
              {answered && idx === question.correctIndex && (
                <Feather name="check-circle" size={18} color={Colors.correct} />
              )}
              {answered && idx === selected && idx !== question.correctIndex && (
                <Feather name="x-circle" size={18} color={Colors.incorrect} />
              )}
            </Pressable>
          ))}
        </View>

        {/* Feedback */}
        {answered && (
          <Animated.View
            style={[
              styles.feedbackCard,
              {
                backgroundColor:
                  selected === question.correctIndex
                    ? Colors.correct + "15"
                    : Colors.incorrect + "15",
                borderColor:
                  selected === question.correctIndex
                    ? Colors.correct
                    : Colors.incorrect,
                opacity: feedbackAnim,
                transform: [
                  {
                    translateY: feedbackAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [10, 0],
                    }),
                  },
                ],
              },
            ]}
          >
            <View style={styles.feedbackIcon}>
              <Feather
                name={
                  selected === question.correctIndex ? "check-circle" : "x-circle"
                }
                size={22}
                color={
                  selected === question.correctIndex
                    ? Colors.correct
                    : Colors.incorrect
                }
              />
              <Text
                style={[
                  styles.feedbackLabel,
                  {
                    color:
                      selected === question.correctIndex
                        ? Colors.correct
                        : Colors.incorrect,
                  },
                ]}
              >
                {selected === question.correctIndex
                  ? strings.correct
                  : strings.incorrect}
              </Text>
            </View>
            <Text style={styles.feedbackExplanation}>
              {question.explanation}
            </Text>
          </Animated.View>
        )}
      </ScrollView>

      {answered && (
        <View
          style={[
            styles.footer,
            { paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 16 },
          ]}
        >
          <Pressable
            style={({ pressed }) => [
              styles.nextBtn,
              { backgroundColor: color, opacity: pressed ? 0.9 : 1 },
            ]}
            onPress={handleNext}
          >
            <Text style={styles.nextBtnText}>
              {qIndex === total - 1 ? strings.claimReward : strings.nextBtn}
            </Text>
            <Feather
              name={qIndex === total - 1 ? "gift" : "arrow-right"}
              size={20}
              color="#FFF"
            />
          </Pressable>
        </View>
      )}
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
  headerTitle: {
    fontSize: 15,
    fontFamily: "Inter_700Bold",
    color: Colors.text,
  },
  qCounter: {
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
    paddingTop: 16,
    gap: 16,
  },
  questionCard: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    padding: 24,
  },
  question: {
    fontSize: 19,
    fontFamily: "Inter_700Bold",
    color: Colors.text,
    lineHeight: 28,
  },
  optionsList: { gap: 10 },
  option: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderRadius: 14,
    padding: 14,
    gap: 12,
    borderWidth: 1.5,
    borderColor: Colors.borderLight,
  },
  optionCorrect: {
    borderColor: Colors.correct,
    backgroundColor: Colors.correct + "10",
  },
  optionWrong: {
    borderColor: Colors.incorrect,
    backgroundColor: Colors.incorrect + "10",
  },
  optionDim: {
    opacity: 0.5,
  },
  optionLetter: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: Colors.surfaceAlt,
    alignItems: "center",
    justifyContent: "center",
  },
  optionLetterText: {
    fontSize: 13,
    fontFamily: "Inter_700Bold",
    color: Colors.textSecondary,
  },
  optionText: {
    flex: 1,
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    color: Colors.text,
    lineHeight: 22,
  },
  optionTextCorrect: {
    color: Colors.correct,
    fontFamily: "Inter_600SemiBold",
  },
  optionTextWrong: {
    color: Colors.incorrect,
    fontFamily: "Inter_600SemiBold",
  },
  optionTextDim: {
    color: Colors.textTertiary,
  },
  feedbackCard: {
    borderRadius: 16,
    padding: 16,
    gap: 8,
    borderWidth: 1.5,
  },
  feedbackIcon: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  feedbackLabel: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
  },
  feedbackExplanation: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    color: Colors.text,
    lineHeight: 22,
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
