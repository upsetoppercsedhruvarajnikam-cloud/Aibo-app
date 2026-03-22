import { router } from "expo-router";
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
import { Colors } from "@/constants/colors";

export default function SplashRoute() {
  const { state, strings } = useApp();
  const insets = useSafeAreaInsets();
  const scale = useRef(new Animated.Value(0.6)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.spring(scale, {
          toValue: 1,
          tension: 60,
          friction: 8,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(textOpacity, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  function handleTap() {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (!state.hasCompletedOnboarding) {
      router.replace("/onboarding");
    } else if (!state.selectedClass) {
      router.replace("/language");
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
      <Pressable onPress={handleTap} style={styles.content}>
        <Animated.View style={{ transform: [{ scale }], opacity }}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoText}>ai</Text>
            <View style={styles.logoDot}>
              <Text style={styles.logoDotText}>bo</Text>
            </View>
          </View>
        </Animated.View>
        <Animated.View style={{ opacity: textOpacity }}>
          <Text style={styles.tagline}>Learn AI. Shape your future.</Text>
          <Text style={styles.tap}>{strings.tapToStart}</Text>
        </Animated.View>
      </Pressable>

      <Animated.View
        style={[
          styles.footer,
          {
            opacity: textOpacity,
            paddingBottom:
              Platform.OS === "web" ? 34 : insets.bottom + 16,
          },
        ]}
      >
        <Text style={styles.footerText}>
          Built for Indian students | Classes 5–10
        </Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 24,
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  logoText: {
    fontSize: 72,
    fontFamily: "Inter_700Bold",
    color: "#FFFFFF",
    letterSpacing: -2,
  },
  logoDot: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginLeft: 2,
  },
  logoDotText: {
    fontSize: 72,
    fontFamily: "Inter_700Bold",
    color: Colors.primary,
    letterSpacing: -2,
  },
  tagline: {
    fontSize: 18,
    fontFamily: "Inter_400Regular",
    color: "rgba(255,255,255,0.9)",
    textAlign: "center",
    marginTop: 8,
  },
  tap: {
    fontSize: 14,
    fontFamily: "Inter_400Regular",
    color: "rgba(255,255,255,0.6)",
    textAlign: "center",
    marginTop: 32,
  },
  footer: {
    paddingBottom: 16,
  },
  footerText: {
    fontSize: 12,
    fontFamily: "Inter_400Regular",
    color: "rgba(255,255,255,0.5)",
    textAlign: "center",
  },
});
