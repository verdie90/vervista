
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
    status: "Status",
    aiPlatform: "AI Platform",
    selectAi: "Select AI Provider",
    apiKey: "API Key",
    save: "Save Changes",
    aiSettingsDesc: "Configure your AI provider and API key for smart features.",
    success: "Settings saved successfully",
    forgotPassword: "Forgot Password?",
    resetPassword: "Reset Password",
    sendResetLink: "Send Reset Link",
    backToLogin: "Back to Login",
    resetEmailSent: "Password reset email sent! Check your inbox.",
    resetEmailError: "Failed to send reset email. Please check the address.",
    enterEmailReset: "Enter your email address and we'll send you a link to reset your password.",
    profileSettings: "Profile Settings",
    profileSettingsDesc: "Update your personal information and manage account security.",
    displayName: "Full Name",
    emailAddress: "Email Address",
    updateProfile: "Update Profile",
    profileUpdated: "Profile updated successfully",
    sendResetEmail: "Send Reset Email",
    resetPasswordDesc: "We will send a password reset link to your registered email address."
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
    status: "Status",
    aiPlatform: "Platform AI",
    selectAi: "Pilih Penyedia AI",
    apiKey: "Kunci API",
    save: "Simpan Perubahan",
    aiSettingsDesc: "Konfigurasikan penyedia AI dan kunci API untuk fitur pintar.",
    success: "Pengaturan berhasil disimpan",
    forgotPassword: "Lupa Kata Sandi?",
    resetPassword: "Atur Ulang Kata Sandi",
    sendResetLink: "Kirim Tautan Atur Ulang",
    backToLogin: "Kembali ke Login",
    resetEmailSent: "Email atur ulang sandi telah dikirim! Periksa kotak masuk Anda.",
    resetEmailError: "Gagal mengirim email atur ulang. Silakan periksa alamat email Anda.",
    enterEmailReset: "Masukkan alamat email Anda dan kami akan mengirimkan tautan untuk mengatur ulang kata sandi Anda.",
    profileSettings: "Pengaturan Profil",
    profileSettingsDesc: "Perbarui informasi pribadi Anda dan kelola keamanan akun.",
    displayName: "Nama Lengkap",
    emailAddress: "Alamat Email",
    updateProfile: "Perbarui Profil",
    profileUpdated: "Profil berhasil diperbarui",
    sendResetEmail: "Kirim Email Reset",
    resetPasswordDesc: "Kami akan mengirimkan tautan atur ulang kata sandi ke alamat email terdaftar Anda."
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
