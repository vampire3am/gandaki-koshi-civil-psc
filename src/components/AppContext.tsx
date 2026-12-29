"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";

export type ProvinceChoice = "gandaki" | "koshi";
export type LevelChoice = "5th" | "4th";
export type LangChoice = "en" | "ne";
export type ExamModeChoice = "custom_blueprint" | "official_ppsc";
export type DifficultyChoice = "all" | "easy" | "medium" | "hard";

interface AppPrefsSnapshot {
  province: ProvinceChoice;
  level: LevelChoice;
  lang: LangChoice;
  examMode: ExamModeChoice;
  difficulty: DifficultyChoice;
}

interface AppContextValue extends AppPrefsSnapshot {
  setProvince: (p: ProvinceChoice) => void;
  setLevel: (l: LevelChoice) => void;
  setLang: (l: LangChoice) => void;
  setExamMode: (m: ExamModeChoice) => void;
  setDifficulty: (d: DifficultyChoice) => void;
}

const DEFAULT_PREFS: AppPrefsSnapshot = {
  province: "gandaki",
  level: "5th",
  lang: "en",
  examMode: "custom_blueprint",
  difficulty: "all",
};

const STORAGE_KEY = "gk_civil_prefs";
const listeners = new Set<() => void>();
let cachedSnapshot: AppPrefsSnapshot = DEFAULT_PREFS;
let initializedFromStorage = false;

function readFromStorage(): AppPrefsSnapshot {
  if (typeof window === "undefined") return DEFAULT_PREFS;
  if (initializedFromStorage) return cachedSnapshot;
  initializedFromStorage = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      cachedSnapshot = {
        province:
          parsed.province === "koshi" || parsed.province === "gandaki"
            ? parsed.province
            : DEFAULT_PREFS.province,
        level:
          parsed.level === "4th" || parsed.level === "5th"
            ? parsed.level
            : DEFAULT_PREFS.level,
        lang:
          parsed.lang === "ne" || parsed.lang === "en"
            ? parsed.lang
            : DEFAULT_PREFS.lang,
        examMode:
          parsed.examMode === "official_ppsc" ||
          parsed.examMode === "custom_blueprint"
            ? parsed.examMode
            : DEFAULT_PREFS.examMode,
        difficulty:
          parsed.difficulty === "easy" ||
          parsed.difficulty === "medium" ||
          parsed.difficulty === "hard" ||
          parsed.difficulty === "all"
            ? parsed.difficulty
            : DEFAULT_PREFS.difficulty,
      };
    }
  } catch {
    cachedSnapshot = DEFAULT_PREFS;
  }
  return cachedSnapshot;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

function updatePrefs(patch: Partial<AppPrefsSnapshot>) {
  const current = readFromStorage();
  cachedSnapshot = { ...current, ...patch };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cachedSnapshot));
  } catch {
    // ignore
  }
  listeners.forEach((l) => l());
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const prefs = useSyncExternalStore(
    subscribe,
    readFromStorage,
    () => DEFAULT_PREFS
  );

  return (
    <AppContext.Provider
      value={{
        ...prefs,
        setProvince: (province) => updatePrefs({ province }),
        setLevel: (level) => updatePrefs({ level }),
        setLang: (lang) => updatePrefs({ lang }),
        setExamMode: (examMode) => updatePrefs({ examMode }),
        setDifficulty: (difficulty) => updatePrefs({ difficulty }),
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppPrefs() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useAppPrefs must be used inside AppProvider");
  }
  return ctx;
}
