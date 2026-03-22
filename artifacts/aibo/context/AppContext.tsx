import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { Language } from "@/constants/languages";
import { STRINGS, type UIStrings } from "@/constants/languages";

const STORAGE_KEY = "aibo_app_state_v2";

export type AppState = {
  hasCompletedOnboarding: boolean;
  language: Language;
  selectedClass: number | null;
  streak: number;
  totalXP: number;
  lastLearnedDate: string | null;
  completedLessons: string[];
  dailyGoalProgress: number;
};

const DEFAULT_STATE: AppState = {
  hasCompletedOnboarding: false,
  language: "english",
  selectedClass: null,
  streak: 0,
  totalXP: 0,
  lastLearnedDate: null,
  completedLessons: [],
  dailyGoalProgress: 0,
};

type AppContextType = {
  state: AppState;
  strings: UIStrings;
  setLanguage: (lang: Language) => void;
  setSelectedClass: (classNum: number) => void;
  completeOnboarding: () => void;
  completeLesson: (lessonId: string, xpEarned: number) => void;
  resetProgress: () => void;
  isLessonComplete: (lessonId: string) => boolean;
};

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(DEFAULT_STATE);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((raw) => {
      if (raw) {
        try {
          const parsed = JSON.parse(raw) as Partial<AppState>;
          setState({ ...DEFAULT_STATE, ...parsed });
        } catch {
          // ignore
        }
      }
      setLoaded(true);
    });
  }, []);

  const save = useCallback((newState: AppState) => {
    setState(newState);
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setState((prev) => {
      const next = { ...prev, language: lang };
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const setSelectedClass = useCallback((classNum: number) => {
    setState((prev) => {
      const next = { ...prev, selectedClass: classNum };
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const completeOnboarding = useCallback(() => {
    setState((prev) => {
      const next = { ...prev, hasCompletedOnboarding: true };
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const completeLesson = useCallback((lessonId: string, xpEarned: number) => {
    setState((prev) => {
      const today = new Date().toDateString();
      const wasYesterday =
        prev.lastLearnedDate === new Date(Date.now() - 86400000).toDateString();
      const wasToday = prev.lastLearnedDate === today;
      const newStreak = wasYesterday ? prev.streak + 1 : wasToday ? prev.streak : 1;
      const alreadyDone = prev.completedLessons.includes(lessonId);
      const next: AppState = {
        ...prev,
        totalXP: prev.totalXP + (alreadyDone ? 0 : xpEarned),
        streak: newStreak,
        lastLearnedDate: today,
        completedLessons: alreadyDone
          ? prev.completedLessons
          : [...prev.completedLessons, lessonId],
        dailyGoalProgress: Math.min(prev.dailyGoalProgress + 1, 3),
      };
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const resetProgress = useCallback(() => {
    const next: AppState = {
      ...DEFAULT_STATE,
      hasCompletedOnboarding: true,
      language: state.language,
      selectedClass: state.selectedClass,
    };
    save(next);
  }, [save, state.language, state.selectedClass]);

  const isLessonComplete = useCallback(
    (lessonId: string) => state.completedLessons.includes(lessonId),
    [state.completedLessons]
  );

  const strings = STRINGS[state.language];

  if (!loaded) return null;

  return (
    <AppContext.Provider
      value={{
        state,
        strings,
        setLanguage,
        setSelectedClass,
        completeOnboarding,
        completeLesson,
        resetProgress,
        isLessonComplete,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
