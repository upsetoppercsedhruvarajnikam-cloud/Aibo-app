import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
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

const CLASSES = [5, 6, 7, 8, 9, 10];

export default function ClassSelectScreen() {
  const { state, strings, setSelectedClass } = useApp();
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState<number | null>(state.selectedClass);

  function handleSelect(c: number) {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelected(c);
  }

  function handleContinue() {
    if (!selected) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setSelectedClass(selected);
    router.replace("/home");
  }

  return (
    <View
      style={[
        styles.container,
        { paddingTop: Platform.OS === "web" ? 67 : insets.top },
      ]}
    >
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left" size={22} color={Colors.text} />
        </Pressable>
        <Text style={styles.title}>{strings.chooseClass}</Text>
        <Text style={styles.subtitle}>We'll tailor content just for you</Text>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.list,
          { paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 100 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {CLASSES.map((c) => {
          const curr = CURRICULUM[c];
          const isSelected = selected === c;
          return (
            <Pressable
              key={c}
              style={({ pressed }) => [
                styles.card,
                isSelected && { borderColor: curr.color, backgroundColor: curr.color + "15" },
                { opacity: pressed ? 0.85 : 1 },
              ]}
              onPress={() => handleSelect(c)}
            >
              <View
                style={[styles.classNumBadge, { backgroundColor: curr.color }]}
              >
                <Text style={styles.classNumText}>{c}</Text>
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.cardTitle}>
                  {strings.classLabel} {c}
                </Text>
                <Text style={styles.cardSub}>{curr.subtitle}</Text>
                <Text style={styles.lessonCount}>
                  {curr.lessons.length} lessons
                </Text>
              </View>
              {isSelected && (
                <View style={[styles.checkCircle, { backgroundColor: curr.color }]}>
                  <Feather name="check" size={16} color="#FFFFFF" />
                </View>
              )}
            </Pressable>
          );
        })}
      </ScrollView>

      {selected && (
        <View
          style={[
            styles.footer,
            { paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 16 },
          ]}
        >
          <Pressable
            style={({ pressed }) => [
              styles.btn,
              { opacity: pressed ? 0.9 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] },
            ]}
            onPress={handleContinue}
          >
            <Text style={styles.btnText}>{strings.continueBtn}</Text>
            <Feather name="arrow-right" size={20} color="#FFFFFF" />
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    gap: 6,
  },
  backBtn: {
    marginBottom: 8,
  },
  title: {
    fontSize: 26,
    fontFamily: "Inter_700Bold",
    color: Colors.text,
  },
  subtitle: {
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    color: Colors.textSecondary,
  },
  list: {
    paddingHorizontal: 24,
    gap: 12,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 2,
    borderColor: Colors.borderLight,
    gap: 16,
  },
  classNumBadge: {
    width: 52,
    height: 52,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  classNumText: {
    fontSize: 24,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
  },
  cardInfo: { flex: 1, gap: 2 },
  cardTitle: {
    fontSize: 17,
    fontFamily: "Inter_700Bold",
    color: Colors.text,
  },
  cardSub: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    color: Colors.textSecondary,
  },
  lessonCount: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    color: Colors.textTertiary,
    marginTop: 2,
  },
  checkCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 8,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },
  btn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    borderRadius: 16,
    gap: 8,
    marginTop: 8,
    marginBottom: 4,
  },
  btnText: {
    fontSize: 17,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
  },
});
