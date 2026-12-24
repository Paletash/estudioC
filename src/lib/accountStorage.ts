import {
  ModuleProgressItem,
  ModuleStatus,
  RouteId,
  StudyStage,
  UserAccount,
  UserPreferences,
  WaitlistRecord,
} from "@/types/platform";

const ACCOUNTS_KEY = "autonomia_mano_v1_accounts";
const CURRENT_USER_KEY = "autonomia_mano_v1_current_email";
const WAITLIST_KEY = "autonomia_mano_v1_waitlist";

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function readJson<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignorar errores de cuota de almacenamiento en modo privado
  }
}

export function getStoredAccounts(): Record<string, UserAccount> {
  return readJson<Record<string, UserAccount>>(ACCOUNTS_KEY, {});
}

export function getCurrentUserEmail(): string | null {
  if (!isBrowser()) return null;
  try {
    return window.localStorage.getItem(CURRENT_USER_KEY);
  } catch {
    return null;
  }
}

export function getCurrentAccount(): UserAccount | null {
  const email = getCurrentUserEmail();
  if (!email) return null;
  const accounts = getStoredAccounts();
  return accounts[email.toLowerCase()] ?? null;
}

export function registerAccount(input: {
  name: string;
  email: string;
  password: string;
  stage: StudyStage;
  primaryRoute: RouteId;
}): { ok: true; account: UserAccount } | { ok: false; error: string } {
  const normalizedEmail = input.email.trim().toLowerCase();
  if (!input.name.trim()) {
    return { ok: false, error: "Escribe tu nombre para identificar tu cuenta." };
  }
  if (!normalizedEmail.includes("@") || !normalizedEmail.includes(".")) {
    return { ok: false, error: "Ingresa un correo electrónico válido." };
  }
  if (input.password.length < 6) {
    return { ok: false, error: "La contraseña debe tener al menos 6 caracteres." };
  }

  const accounts = getStoredAccounts();
  if (accounts[normalizedEmail]) {
    return {
      ok: false,
      error: "Ya existe una cuenta registrada con ese correo. Inicia sesión.",
    };
  }

  const newAccount: UserAccount = {
    id: `usr_${Date.now()}`,
    name: input.name.trim(),
    email: normalizedEmail,
    password: input.password,
    stage: input.stage,
    primaryRoute: input.primaryRoute,
    planName: "Plan Estudiante (Gratis)",
    createdAt: new Date().toISOString(),
    preferences: {
      notifyNewModules: true,
      notifyProLaunch: false,
      weeklyStudyReminder: true,
    },
    progress: {},
  };

  accounts[normalizedEmail] = newAccount;
  writeJson(ACCOUNTS_KEY, accounts);
  if (isBrowser()) {
    window.localStorage.setItem(CURRENT_USER_KEY, normalizedEmail);
  }
  return { ok: true, account: newAccount };
}

export function loginAccount(
  email: string,
  password: string
): { ok: true; account: UserAccount } | { ok: false; error: string } {
  const normalizedEmail = email.trim().toLowerCase();
  const accounts = getStoredAccounts();
  const existing = accounts[normalizedEmail];

  if (!existing) {
    return { ok: false, error: "No encontramos una cuenta con ese correo." };
  }
  if (existing.password !== password) {
    return { ok: false, error: "La contraseña no coincide." };
  }

  if (isBrowser()) {
    window.localStorage.setItem(CURRENT_USER_KEY, normalizedEmail);
  }
  return { ok: true, account: existing };
}

export function loginDemoAccount(): UserAccount {
  const demoEmail = "camila.estudiante@ejemplo.mx";
  const accounts = getStoredAccounts();
  const existing = accounts[demoEmail];

  if (existing) {
    if (isBrowser()) {
      window.localStorage.setItem(CURRENT_USER_KEY, demoEmail);
    }
    return existing;
  }

  const now = new Date().toISOString();
  const demoAccount: UserAccount = {
    id: "usr_demo_student",
    name: "Camila Morales",
    email: demoEmail,
    password: "demo1234",
    stage: "Universidad",
    primaryRoute: "ia-creacion",
    planName: "Plan Estudiante (Gratis)",
    createdAt: now,
    preferences: {
      notifyNewModules: true,
      notifyProLaunch: true,
      weeklyStudyReminder: true,
    },
    progress: {
      "para-que-sirve-cada-ia": {
        slug: "para-que-sirve-cada-ia",
        saved: true,
        status: "completado",
        updatedAt: now,
      },
      "unir-ias-con-trabajos-y-aplicaciones": {
        slug: "unir-ias-con-trabajos-y-aplicaciones",
        saved: true,
        status: "en-curso",
        updatedAt: now,
      },
      "estudios-para-examenes-y-memorizacion": {
        slug: "estudios-para-examenes-y-memorizacion",
        saved: true,
        status: "pendiente",
        updatedAt: now,
      },
    },
  };

  accounts[demoEmail] = demoAccount;
  writeJson(ACCOUNTS_KEY, accounts);
  if (isBrowser()) {
    window.localStorage.setItem(CURRENT_USER_KEY, demoEmail);
  }
  return demoAccount;
}

export function logoutAccount(): void {
  if (!isBrowser()) return;
  window.localStorage.removeItem(CURRENT_USER_KEY);
}

export function saveAccountChanges(updated: UserAccount): UserAccount {
  const accounts = getStoredAccounts();
  accounts[updated.email.toLowerCase()] = updated;
  writeJson(ACCOUNTS_KEY, accounts);
  return updated;
}

export function updateAccountProfile(
  current: UserAccount,
  patch: {
    name: string;
    email: string;
    stage: StudyStage;
    primaryRoute: RouteId;
    preferences: UserPreferences;
  }
): { ok: true; account: UserAccount } | { ok: false; error: string } {
  const normalizedNewEmail = patch.email.trim().toLowerCase();
  if (!patch.name.trim()) {
    return { ok: false, error: "El nombre no puede quedar vacío." };
  }
  if (!normalizedNewEmail.includes("@") || !normalizedNewEmail.includes(".")) {
    return { ok: false, error: "Escribe un correo electrónico válido." };
  }

  const accounts = getStoredAccounts();
  const oldEmail = current.email.toLowerCase();

  if (normalizedNewEmail !== oldEmail && accounts[normalizedNewEmail]) {
    return { ok: false, error: "Ese correo ya está en uso por otra cuenta." };
  }

  const nextAccount: UserAccount = {
    ...current,
    name: patch.name.trim(),
    email: normalizedNewEmail,
    stage: patch.stage,
    primaryRoute: patch.primaryRoute,
    preferences: patch.preferences,
  };

  if (normalizedNewEmail !== oldEmail) {
    delete accounts[oldEmail];
  }
  accounts[normalizedNewEmail] = nextAccount;
  writeJson(ACCOUNTS_KEY, accounts);
  if (isBrowser()) {
    window.localStorage.setItem(CURRENT_USER_KEY, normalizedNewEmail);
  }
  return { ok: true, account: nextAccount };
}

export function toggleModuleSaved(
  account: UserAccount,
  slug: string
): UserAccount {
  const existing = account.progress[slug];
  const now = new Date().toISOString();
  const nextProgress: Record<string, ModuleProgressItem> = {
    ...account.progress,
  };

  if (existing && existing.saved) {
    nextProgress[slug] = {
      ...existing,
      saved: false,
      updatedAt: now,
    };
  } else {
    nextProgress[slug] = {
      slug,
      saved: true,
      status: existing?.status ?? "pendiente",
      updatedAt: now,
    };
  }

  return saveAccountChanges({
    ...account,
    progress: nextProgress,
  });
}

export function updateModuleStatus(
  account: UserAccount,
  slug: string,
  status: ModuleStatus
): UserAccount {
  const existing = account.progress[slug];
  const now = new Date().toISOString();
  const nextAccount: UserAccount = {
    ...account,
    progress: {
      ...account.progress,
      [slug]: {
        ...existing,
        slug,
        saved: existing?.saved ?? true,
        status,
        updatedAt: now,
      },
    },
  };
  return saveAccountChanges(nextAccount);
}

export function toggleLessonComplete(
  account: UserAccount,
  moduleSlug: string,
  lessonSlug: string,
  totalLessons: number
): UserAccount {
  const existing = account.progress[moduleSlug];
  const currentCompleted = existing?.completedLessons ?? [];
  const exists = currentCompleted.includes(lessonSlug);
  const nextCompleted = exists
    ? currentCompleted.filter((item) => item !== lessonSlug)
    : [...currentCompleted, lessonSlug];

  let nextStatus: ModuleStatus = "pendiente";
  if (totalLessons > 0 && nextCompleted.length >= totalLessons) {
    nextStatus = "completado";
  } else if (nextCompleted.length > 0) {
    nextStatus = "en-curso";
  }

  const now = new Date().toISOString();
  return saveAccountChanges({
    ...account,
    progress: {
      ...account.progress,
      [moduleSlug]: {
        ...existing,
        slug: moduleSlug,
        saved: true,
        status: nextStatus,
        completedLessons: nextCompleted,
        lastLessonSlug: lessonSlug,
        updatedAt: now,
      },
    },
  });
}

export function markLessonVisited(
  account: UserAccount,
  moduleSlug: string,
  lessonSlug: string
): UserAccount {
  const existing = account.progress[moduleSlug];
  if (!existing) return account;
  if (existing.lastLessonSlug === lessonSlug) return account;

  const now = new Date().toISOString();
  return saveAccountChanges({
    ...account,
    progress: {
      ...account.progress,
      [moduleSlug]: {
        ...existing,
        lastLessonSlug: lessonSlug,
        updatedAt: now,
      },
    },
  });
}

export function getWaitlistRecords(): WaitlistRecord[] {
  return readJson<WaitlistRecord[]>(WAITLIST_KEY, []);
}

export function addWaitlistRecord(record: {
  plan: "Plan Pro" | "Plan Docente y Grupos";
  email: string;
  stage?: StudyStage;
}): { ok: true; records: WaitlistRecord[] } | { ok: false; error: string } {
  const normalized = record.email.trim().toLowerCase();
  if (!normalized.includes("@") || !normalized.includes(".")) {
    return { ok: false, error: "Ingresa un correo electrónico válido." };
  }

  const current = getWaitlistRecords();
  const duplicate = current.some(
    (item) => item.plan === record.plan && item.email === normalized
  );

  if (duplicate) {
    return { ok: true, records: current };
  }

  const next: WaitlistRecord[] = [
    ...current,
    {
      plan: record.plan,
      email: normalized,
      stage: record.stage,
      createdAt: new Date().toISOString(),
    },
  ];
  writeJson(WAITLIST_KEY, next);
  return { ok: true, records: next };
}
