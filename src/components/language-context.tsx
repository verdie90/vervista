
"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "id";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    dashboard: "Dashboard",
    goals: "My Goals",
    progress: "Progress Report",
    tasks: "Daily Tasks",
    addTask: "Add Task",
    addGoal: "Add Goal",
    quickAdd: "Quick Add",
    completion: "Completion",
    completed: "Completed",
    remaining: "Remaining",
    summary: "Today's Summary",
    settings: "Settings",
    noTasks: "No tasks for today!",
    growth: "Growth",
    focus: "Focus",
    status: "Status"
  },
  id: {
    dashboard: "Dasbor",
    goals: "Target Saya",
    progress: "Laporan Kemajuan",
    tasks: "Tugas Harian",
    addTask: "Tambah Tugas",
    addGoal: "Tambah Target",
    quickAdd: "Tambah Cepat",
    completion: "Penyelesaian",
    completed: "Selesai",
    remaining: "Sisa",
    summary: "Ringkasan Hari Ini",
    settings: "Pengaturan",
    noTasks: "Tidak ada tugas hari ini!",
    growth: "Pertumbuhan",
    focus: "Fokus",
    status: "Status"
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  const t = (key: string) => translations[language][key] || key;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
