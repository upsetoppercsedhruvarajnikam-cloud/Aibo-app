import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  FlatList,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useApp } from "@/context/AppContext";
import { LANGUAGES, type Language } from "@/constants/languages";
import { Colors } from "@/constants/colors";

export default function LanguageScreen() {
  const { state, strings, setLanguage } = useApp();
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState<Language>(state.language);

  function handleSelect(lang: Language) {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelected(lang);
    setLanguage(lang);
  }

  function handleContinue() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setLanguage(selected);
    if (!state.selectedClass) {
      router.replace("/classSelect");
    } else {
      router.replace("/home");
    }
  }

  return (
    <View
      style={[
        styles.container,
        { paddingTop: Platform.OS === "web" ? 67 : insets.top },
      ]}
    >
      <View style={styles.header}>
        <View style={styles.logoSmall}>
          <Text style={styles.logoText}>aibo</Text>
        </View>
        <Text style={styles.title}>{strings.chooseLanguage}</Text>
      </View>

      <FlatList
        data={LANGUAGES}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.list}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => {
          const isSelected = selected === item.id;
          return (
            <Pressable
              style={({ pressed }) => [
                styles.card,
                isSelected && styles.cardSelected,
                { opacity: pressed ? 0.85 : 1 },
              ]}
              onPress={() => handleSelect(item.id)}
            >
              {isSelected && (
                <View style={styles.checkBadge}>
                  <Feather name="check" size={12} color="#FFFFFF" />
                </View>
              )}
              <Text style={styles.cardFlag}>{item.flag}</Text>
              <Text
                style={[styles.cardNative, isSelected && styles.cardNativeSelected]}
              >
                {item.nativeLabel}
              </Text>
              <Text
                style={[styles.cardLabel, isSelected && styles.cardLabelSelected]}
              >
                {item.label}
              </Text>
            </Pressable>
          );
        }}
      />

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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 20,
    gap: 12,
  },
  logoSmall: {
    backgroundColor: Colors.primary,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 4,
    alignSelf: "flex-start",
  },
  logoText: {
    fontSize: 18,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
  },
  title: {
    fontSize: 26,
    fontFamily: "Inter_700Bold",
    color: Colors.text,
    marginTop: 4,
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  row: {
    gap: 12,
    marginBottom: 12,
  },
  card: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    gap: 6,
    borderWidth: 2,
    borderColor: Colors.borderLight,
    position: "relative",
  },
  cardSelected: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primary,
  },
  checkBadge: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  cardFlag: {
    fontSize: 28,
  },
  cardNative: {
    fontSize: 16,
    fontFamily: "Inter_700Bold",
    color: Colors.text,
    textAlign: "center",
  },
  cardNativeSelected: {
    color: Colors.primaryDark,
  },
  cardLabel: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    color: Colors.textSecondary,
    textAlign: "center",
  },
  cardLabelSelected: {
    color: Colors.primaryDark,
  },
  footer: {
    paddingHorizontal: 24,
    paddingTop: 8,
  },
  btn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    borderRadius: 16,
    gap: 8,
    marginBottom: 8,
  },
  btnText: {
    fontSize: 17,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
  },
});
