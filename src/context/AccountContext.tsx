"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  addWaitlistRecord,
  getCurrentAccount,
  getWaitlistRecords,
  loginAccount,
  loginDemoAccount,
  logoutAccount,
  markLessonVisited as storeMarkLessonVisited,
  registerAccount,
  toggleLessonComplete as storeToggleLessonComplete,
  toggleModuleSaved,
  updateAccountProfile,
  updateModuleStatus,
} from "@/lib/accountStorage";
import {
  ModuleStatus,
  RouteId,
  StudyStage,
  UserAccount,
  UserPreferences,
  WaitlistRecord,
} from "@/types/platform";

interface AccountContextValue {
  account: UserAccount | null;
  hydrated: boolean;
  waitlist: WaitlistRecord[];
  register: (input: {
    name: string;
    email: string;
    password: string;
    stage: StudyStage;
    primaryRoute: RouteId;
  }) => { ok: true } | { ok: false; error: string };
  login: (
    email: string,
    password: string
  ) => { ok: true } | { ok: false; error: string };
  loginDemo: () => void;
  logout: () => void;
  updateProfile: (patch: {
    name: string;
    email: string;
    stage: StudyStage;
    primaryRoute: RouteId;
    preferences: UserPreferences;
  }) => { ok: true } | { ok: false; error: string };
  toggleSaveModule: (slug: string) => boolean;
  setModuleStatus: (slug: string, status: ModuleStatus) => boolean;
  toggleLessonComplete: (
    moduleSlug: string,
    lessonSlug: string,
    totalLessons: number
  ) => boolean;
  markLessonVisited: (moduleSlug: string, lessonSlug: string) => void;
  joinWaitlist: (input: {
    plan: "Plan Pro" | "Plan Docente y Grupos";
    email: string;
    stage?: StudyStage;
  }) => { ok: true } | { ok: false; error: string };
  isOnWaitlist: (plan: "Plan Pro" | "Plan Docente y Grupos") => boolean;
}

const AccountContext = createContext<AccountContextValue | null>(null);

export function AccountProvider({ children }: { children: React.ReactNode }) {
  const [account, setAccount] = useState<UserAccount | null>(null);
  const [waitlist, setWaitlist] = useState<WaitlistRecord[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setAccount(getCurrentAccount());
    setWaitlist(getWaitlistRecords());
    setHydrated(true);
  }, []);

  const register: AccountContextValue["register"] = (input) => {
    const res = registerAccount(input);
    if (!res.ok) return res;
    setAccount(res.account);
    return { ok: true };
  };

  const login: AccountContextValue["login"] = (email, password) => {
    const res = loginAccount(email, password);
    if (!res.ok) return res;
    setAccount(res.account);
    return { ok: true };
  };

  const loginDemo = () => {
    const demo = loginDemoAccount();
    setAccount(demo);
  };

  const logout = () => {
    logoutAccount();
    setAccount(null);
  };

  const updateProfile: AccountContextValue["updateProfile"] = (patch) => {
    if (!account) {
      return { ok: false, error: "Debes iniciar sesión primero." };
    }
    const res = updateAccountProfile(account, patch);
    if (!res.ok) return res;
    setAccount(res.account);
    return { ok: true };
  };

  const toggleSaveModule = (slug: string): boolean => {
    if (!account) return false;
    const updated = toggleModuleSaved(account, slug);
    setAccount(updated);
    return true;
  };

  const setModuleStatus = (slug: string, status: ModuleStatus): boolean => {
    if (!account) return false;
    const updated = updateModuleStatus(account, slug, status);
    setAccount(updated);
    return true;
  };

  const toggleLessonComplete = (
    moduleSlug: string,
    lessonSlug: string,
    totalLessons: number
  ): boolean => {
    if (!account) return false;
    const updated = storeToggleLessonComplete(
      account,
      moduleSlug,
      lessonSlug,
      totalLessons
    );
    setAccount(updated);
    return true;
  };

  const markLessonVisited = (moduleSlug: string, lessonSlug: string) => {
    if (!account) return;
    const updated = storeMarkLessonVisited(account, moduleSlug, lessonSlug);
    if (updated !== account) {
      setAccount(updated);
    }
  };

  const joinWaitlist: AccountContextValue["joinWaitlist"] = (input) => {
    const res = addWaitlistRecord(input);
    if (!res.ok) return res;
    setWaitlist(res.records);
    return { ok: true };
  };

  const isOnWaitlist = (plan: "Plan Pro" | "Plan Docente y Grupos") => {
    if (!account) return false;
    return waitlist.some(
      (item) =>
        item.plan === plan &&
        item.email.toLowerCase() === account.email.toLowerCase()
    );
  };

  return (
    <AccountContext.Provider
      value={{
        account,
        hydrated,
        waitlist,
        register,
        login,
        loginDemo,
        logout,
        updateProfile,
        toggleSaveModule,
        setModuleStatus,
        toggleLessonComplete,
        markLessonVisited,
        joinWaitlist,
        isOnWaitlist,
      }}
    >
      {children}
    </AccountContext.Provider>
  );
}

export function useAccount(): AccountContextValue {
  const ctx = useContext(AccountContext);
  if (!ctx) {
    throw new Error("useAccount debe usarse dentro de AccountProvider");
  }
  return ctx;
}
