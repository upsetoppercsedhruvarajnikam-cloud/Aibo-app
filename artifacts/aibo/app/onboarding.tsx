import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";
import React, { useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useApp } from "@/context/AppContext";
import { Colors } from "@/constants/colors";

const { width } = Dimensions.get("window");

const PAGES = [
  {
    iconName: "zap" as const,
    bg: Colors.primary,
    titleKey: "onboardingTitle1" as const,
    bodyKey: "onboardingBody1" as const,
  },
  {
    iconName: "star" as const,
    bg: "#8B5CF6",
    titleKey: "onboardingTitle2" as const,
    bodyKey: "onboardingBody2" as const,
  },
  {
    iconName: "globe" as const,
    bg: "#3B82F6",
    titleKey: "onboardingTitle3" as const,
    bodyKey: "onboardingBody3" as const,
  },
];

export default function OnboardingScreen() {
  const { strings, completeOnboarding } = useApp();
  const insets = useSafeAreaInsets();
  const [currentPage, setCurrentPage] = useState(0);
  const scrollRef = useRef<ScrollView>(null);

  function goNext() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (currentPage < PAGES.length - 1) {
      const next = currentPage + 1;
      scrollRef.current?.scrollTo({ x: next * width, animated: true });
      setCurrentPage(next);
    } else {
      completeOnboarding();
      router.replace("/language");
    }
  }

  const page = PAGES[currentPage];
  const isLast = currentPage === PAGES.length - 1;

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: page.bg },
        { paddingTop: Platform.OS === "web" ? 67 : insets.top },
      ]}
    >
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        scrollEnabled={false}
        showsHorizontalScrollIndicator={false}
        style={styles.scroll}
      >
        {PAGES.map((p, i) => (
          <View key={i} style={[styles.page, { width }]}>
            <View style={styles.iconWrap}>
              <Feather name={p.iconName} size={80} color="#FFFFFF" />
            </View>
            <Text style={styles.title}>{strings[p.titleKey]}</Text>
            <Text style={styles.body}>{strings[p.bodyKey]}</Text>
          </View>
        ))}
      </ScrollView>

      <View
        style={[
          styles.bottom,
          { paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 16 },
        ]}
      >
        <View style={styles.dots}>
          {PAGES.map((_, i) => (
            <View
              key={i}
              style={[styles.dot, i === currentPage && styles.dotActive]}
            />
          ))}
        </View>
        <Pressable
          style={({ pressed }) => [
            styles.btn,
            { opacity: pressed ? 0.85 : 1, transform: [{ scale: pressed ? 0.97 : 1 }] },
          ]}
          onPress={goNext}
        >
          <Text style={styles.btnText}>
            {isLast ? strings.getStarted : strings.continueBtn}
          </Text>
          <Feather name="arrow-right" size={20} color={page.bg} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { flex: 1 },
  page: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
    gap: 24,
  },
  iconWrap: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
    textAlign: "center",
    lineHeight: 36,
  },
  body: {
    fontSize: 16,
    fontFamily: "Inter_400Regular",
    color: "rgba(255,255,255,0.85)",
    textAlign: "center",
    lineHeight: 26,
  },
  bottom: {
    paddingHorizontal: 24,
    gap: 20,
    alignItems: "center",
  },
  dots: {
    flexDirection: "row",
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(255,255,255,0.35)",
  },
  dotActive: {
    width: 24,
    backgroundColor: "#FFFFFF",
  },
  btn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 16,
    gap: 8,
    width: "100%",
    marginBottom: 8,
  },
  btnText: {
    fontSize: 17,
    fontFamily: "Inter_700Bold",
    color: Colors.primary,
  },
});
