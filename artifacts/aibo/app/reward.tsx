import { Feather } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import * as Haptics from "expo-haptics";
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useApp } from "@/context/AppContext";
import { CURRICULUM } from "@/constants/curriculum";
import { Colors } from "@/constants/colors";

export default function RewardScreen() {
  const { lessonId, classNum, xp, score, total } = useLocalSearchParams<{
    lessonId: string;
    classNum: string;
    xp: string;
    score: string;
    total: string;
  }>();
  const { strings, state } = useApp();
  const insets = useSafeAreaInsets();

  const cn = parseInt(classNum ?? "5");
  const curriculum = CURRICULUM[cn];
  const lesson = curriculum?.lessons.find((l) => l.id === lessonId);
  const color = curriculum?.color ?? Colors.primary;

  const xpNum = parseInt(xp ?? "0");
  const scoreNum = parseInt(score ?? "0");
  const totalNum = parseInt(total ?? "3");
  const pct = scoreNum / totalNum;
  const stars = pct >= 0.9 ? 3 : pct >= 0.6 ? 2 : 1;

  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const starAnims = [
    useRef(new Animated.Value(0)).current,
    useRef(new Animated.Value(0)).current,
    useRef(new Animated.Value(0)).current,
  ];

  useEffect(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Animated.sequence([
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 50,
          friction: 7,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
      ]),
      Animated.stagger(
        120,
        starAnims.slice(0, stars).map((a) =>
          Animated.spring(a, {
            toValue: 1,
            tension: 60,
            friction: 6,
            useNativeDriver: true,
          })
        )
      ),
    ]).start();
  }, []);

  function handleHome() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.replace("/home");
  }

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: color, paddingTop: Platform.OS === "web" ? 67 : insets.top },
      ]}
    >
      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        <Animated.View style={[styles.trophy, { transform: [{ scale: scaleAnim }] }]}>
          <Feather name="award" size={80} color="#FFFFFF" />
        </Animated.View>

        <Text style={styles.wellDone}>{strings.wellDone}</Text>
        <Text style={styles.lessonName}>{lesson?.title}</Text>

        {/* Stars */}
        <View style={styles.stars}>
          {[0, 1, 2].map((i) => (
            <Animated.View
              key={i}
              style={{
                transform: [{ scale: starAnims[i] }],
                opacity: i < stars ? 1 : 0.3,
              }}
            >
              <Feather
                name="star"
                size={40}
                color={i < stars ? "#FFD700" : "rgba(255,255,255,0.4)"}
              />
            </Animated.View>
          ))}
        </View>

        {/* Score row */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statNum}>{scoreNum}/{totalNum}</Text>
            <Text style={styles.statLabel}>{strings.yourScore}</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statNum}>+{xpNum}</Text>
            <Text style={styles.statLabel}>{strings.xpEarned}</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statNum}>{state.streak}</Text>
            <Text style={styles.statLabel}>{strings.streakLabel}</Text>
          </View>
        </View>
      </Animated.View>

      <View
        style={[
          styles.footer,
          { paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 16 },
        ]}
      >
        <Pressable
          style={({ pressed }) => [
            styles.homeBtn,
            { opacity: pressed ? 0.9 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] },
          ]}
          onPress={handleHome}
        >
          <Feather name="home" size={20} color={color} />
          <Text style={[styles.homeBtnText, { color }]}>
            {strings.keepLearning}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    gap: 20,
  },
  trophy: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
  },
  wellDone: {
    fontSize: 36,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
    textAlign: "center",
  },
  lessonName: {
    fontSize: 16,
    fontFamily: "Inter_400Regular",
    color: "rgba(255,255,255,0.85)",
    textAlign: "center",
  },
  stars: {
    flexDirection: "row",
    gap: 12,
    marginVertical: 8,
  },
  statsRow: {
    flexDirection: "row",
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 20,
    padding: 20,
    gap: 16,
    alignItems: "center",
    width: "100%",
  },
  statBox: {
    flex: 1,
    alignItems: "center",
    gap: 4,
  },
  statNum: {
    fontSize: 24,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
  },
  statLabel: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    color: "rgba(255,255,255,0.8)",
    textAlign: "center",
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: "rgba(255,255,255,0.3)",
  },
  footer: {
    width: "100%",
    paddingHorizontal: 24,
    paddingTop: 8,
  },
  homeBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    paddingVertical: 16,
    borderRadius: 16,
    gap: 8,
    marginBottom: 8,
  },
  homeBtnText: {
    fontSize: 17,
    fontFamily: "Inter_700Bold",
  },
});
