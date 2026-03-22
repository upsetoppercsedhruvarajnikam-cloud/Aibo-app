import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useApp } from "@/context/AppContext";
import { LANGUAGES, type Language } from "@/constants/languages";
import { CURRICULUM } from "@/constants/curriculum";
import { Colors } from "@/constants/colors";

const CLASSES = [5, 6, 7, 8, 9, 10];

export default function SettingsScreen() {
  const { state, strings, setLanguage, setSelectedClass, resetProgress } = useApp();
  const insets = useSafeAreaInsets();
  const [expandLang, setExpandLang] = useState(false);
  const [expandClass, setExpandClass] = useState(false);

  function handleResetProgress() {
    Alert.alert(
      "Reset Progress",
      "This will clear all your XP, streaks, and completed lessons. Are you sure?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: () => {
            resetProgress();
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          },
        },
      ]
    );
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
        <Text style={styles.title}>{strings.settingsTitle}</Text>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: Platform.OS === "web" ? 34 : insets.bottom + 32 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Stats summary */}
        <View style={styles.statsCard}>
          <View style={styles.statRow}>
            <Feather name="zap" size={18} color={Colors.streakOrange} />
            <Text style={styles.statLabel}>{strings.streakLabel}</Text>
            <Text style={styles.statValue}>{state.streak} {strings.days}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.statRow}>
            <Feather name="star" size={18} color={Colors.xpPurple} />
            <Text style={styles.statLabel}>{strings.xpLabel}</Text>
            <Text style={styles.statValue}>{state.totalXP}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.statRow}>
            <Feather name="check-circle" size={18} color={Colors.primary} />
            <Text style={styles.statLabel}>{strings.lesson + "s Completed"}</Text>
            <Text style={styles.statValue}>{state.completedLessons.length}</Text>
          </View>
        </View>

        {/* Language section */}
        <View style={styles.section}>
          <Pressable
            style={styles.sectionHeader}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              setExpandLang(!expandLang);
            }}
          >
            <View style={styles.sectionLeft}>
              <Feather name="globe" size={20} color={Colors.info} />
              <Text style={styles.sectionTitle}>{strings.changeLanguage}</Text>
            </View>
            <Text style={styles.currentValue}>
              {LANGUAGES.find((l) => l.id === state.language)?.nativeLabel}
            </Text>
            <Feather
              name={expandLang ? "chevron-up" : "chevron-down"}
              size={18}
              color={Colors.textTertiary}
            />
          </Pressable>
          {expandLang && (
            <View style={styles.expandContent}>
              {LANGUAGES.map((lang) => (
                <Pressable
                  key={lang.id}
                  style={[
                    styles.optionRow,
                    state.language === lang.id && styles.optionRowSelected,
                  ]}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    setLanguage(lang.id as Language);
                  }}
                >
                  <Text style={styles.optionText}>
                    {lang.nativeLabel} ({lang.label})
                  </Text>
                  {state.language === lang.id && (
                    <Feather name="check" size={16} color={Colors.primary} />
                  )}
                </Pressable>
              ))}
            </View>
          )}
        </View>

        {/* Class section */}
        <View style={styles.section}>
          <Pressable
            style={styles.sectionHeader}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              setExpandClass(!expandClass);
            }}
          >
            <View style={styles.sectionLeft}>
              <Feather name="book" size={20} color={Colors.accent} />
              <Text style={styles.sectionTitle}>{strings.changeClass}</Text>
            </View>
            <Text style={styles.currentValue}>
              {state.selectedClass
                ? `${strings.classLabel} ${state.selectedClass}`
                : "—"}
            </Text>
            <Feather
              name={expandClass ? "chevron-up" : "chevron-down"}
              size={18}
              color={Colors.textTertiary}
            />
          </Pressable>
          {expandClass && (
            <View style={styles.expandContent}>
              {CLASSES.map((c) => {
                const curr = CURRICULUM[c];
                return (
                  <Pressable
                    key={c}
                    style={[
                      styles.optionRow,
                      state.selectedClass === c && styles.optionRowSelected,
                    ]}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      setSelectedClass(c);
                      setExpandClass(false);
                    }}
                  >
                    <View
                      style={[styles.classColorDot, { backgroundColor: curr.color }]}
                    />
                    <Text style={styles.optionText}>
                      {strings.classLabel} {c} — {curr.subtitle}
                    </Text>
                    {state.selectedClass === c && (
                      <Feather name="check" size={16} color={Colors.primary} />
                    )}
                  </Pressable>
                );
              })}
            </View>
          )}
        </View>

        {/* Reset */}
        <Pressable
          style={({ pressed }) => [
            styles.dangerBtn,
            { opacity: pressed ? 0.85 : 1 },
          ]}
          onPress={handleResetProgress}
        >
          <Feather name="trash-2" size={18} color={Colors.danger} />
          <Text style={styles.dangerBtnText}>Reset All Progress</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  backBtn: { padding: 6 },
  title: {
    fontSize: 22,
    fontFamily: "Inter_700Bold",
    color: Colors.text,
  },
  scroll: {
    paddingHorizontal: 20,
    paddingTop: 8,
    gap: 16,
  },
  statsCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    gap: 0,
  },
  statRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 12,
  },
  statLabel: {
    flex: 1,
    fontSize: 15,
    fontFamily: "Inter_400Regular",
    color: Colors.text,
  },
  statValue: {
    fontSize: 15,
    fontFamily: "Inter_700Bold",
    color: Colors.text,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.borderLight,
  },
  section: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    overflow: "hidden",
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 12,
  },
  sectionLeft: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  sectionTitle: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    color: Colors.text,
  },
  currentValue: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    color: Colors.textSecondary,
    marginRight: 4,
  },
  expandContent: {
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    padding: 8,
  },
  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    gap: 10,
  },
  optionRowSelected: {
    backgroundColor: Colors.primaryLight + "40",
  },
  optionText: {
    flex: 1,
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    color: Colors.text,
  },
  classColorDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  dangerBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.dangerLight,
    borderRadius: 14,
    padding: 16,
    gap: 8,
    marginTop: 8,
  },
  dangerBtnText: {
    fontSize: 15,
    fontFamily: "Inter_600SemiBold",
    color: Colors.danger,
  },
});
