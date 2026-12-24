"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { BookmarkMinus, Check, LogOut } from "lucide-react";
import { useAccount } from "@/context/AccountContext";
import { COURSE_MODULES, getModuleBySlug } from "@/data/modules";
import { LEARNING_ROUTES } from "@/data/routes";
import { RouteBadge } from "@/components/RouteBadge";
import {
  ModuleStatus,
  RouteId,
  StudyStage,
  UserPreferences,
} from "@/types/platform";

type AuthMode = "login" | "register";
type AccountTab = "modulos" | "perfil" | "plan";
type StatusFilter = "todos" | ModuleStatus;

const STATUS_LABELS: Record<ModuleStatus, string> = {
  pendiente: "Pendiente",
  "en-curso": "En curso",
  completado: "Completado",
};

export function AccountClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const {
    account,
    hydrated,
    register,
    login,
    loginDemo,
    logout,
    updateProfile,
    toggleSaveModule,
    setModuleStatus,
    isOnWaitlist,
  } = useAccount();

  const modeParam = searchParams.get("mode");
  const tabParam = searchParams.get("tab") as AccountTab | null;
  const nextParam = searchParams.get("next");

  const [authMode, setAuthMode] = useState<AuthMode>(
    modeParam === "register" ? "register" : "login"
  );
  const [activeTab, setActiveTab] = useState<AccountTab>(
    tabParam === "perfil" || tabParam === "plan" ? tabParam : "modulos"
  );

  // Estado formulario auth
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [stage, setStage] = useState<StudyStage>("Universidad");
  const [primaryRoute, setPrimaryRoute] = useState<RouteId>("ia-creacion");
  const [authError, setAuthError] = useState<string | null>(null);

  // Estado filtros Mis módulos
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("todos");

  // Estado edición perfil
  const [profileName, setProfileName] = useState("");
  const [profileEmail, setProfileEmail] = useState("");
  const [profileStage, setProfileStage] = useState<StudyStage>("Universidad");
  const [profileRoute, setProfileRoute] = useState<RouteId>("ia-creacion");
  const [profilePrefs, setProfilePrefs] = useState<UserPreferences>({
    notifyNewModules: true,
    notifyProLaunch: false,
    weeklyStudyReminder: true,
  });
  const [profileFeedback, setProfileFeedback] = useState<{
    type: "ok" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    if (modeParam === "register") setAuthMode("register");
    if (modeParam === "login") setAuthMode("login");
  }, [modeParam]);

  useEffect(() => {
    if (tabParam === "modulos" || tabParam === "perfil" || tabParam === "plan") {
      setActiveTab(tabParam);
    }
  }, [tabParam]);

  useEffect(() => {
    if (account) {
      setProfileName(account.name);
      setProfileEmail(account.email);
      setProfileStage(account.stage);
      setProfileRoute(account.primaryRoute);
      setProfilePrefs(account.preferences);
    }
  }, [account]);

  const savedModulesList = useMemo(() => {
    if (!account) return [];
    return Object.values(account.progress)
      .filter((item) => item.saved)
      .map((item) => {
        const mod = getModuleBySlug(item.slug);
        if (!mod) return null;
        return {
          ...item,
          module: mod,
        };
      })
      .filter((item): item is NonNullable<typeof item> => Boolean(item))
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }, [account]);

  const filteredSavedModules = useMemo(() => {
    if (statusFilter === "todos") return savedModulesList;
    return savedModulesList.filter((item) => item.status === statusFilter);
  }, [savedModulesList, statusFilter]);

  const counts = useMemo(() => {
    return {
      total: savedModulesList.length,
      enCurso: savedModulesList.filter((m) => m.status === "en-curso").length,
      completados: savedModulesList.filter((m) => m.status === "completado")
        .length,
    };
  }, [savedModulesList]);

  const handleAuthSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setAuthError(null);

    if (authMode === "register") {
      const res = register({
        name,
        email,
        password,
        stage,
        primaryRoute,
      });
      if (!res.ok) {
        setAuthError(res.error);
        return;
      }
    } else {
      const res = login(email, password);
      if (!res.ok) {
        setAuthError(res.error);
        return;
      }
    }

    if (nextParam && nextParam.startsWith("/")) {
      router.push(nextParam);
    }
  };

  const handleDemoLogin = () => {
    loginDemo();
    if (nextParam && nextParam.startsWith("/")) {
      router.push(nextParam);
    }
  };

  const handleProfileSave = (event: React.FormEvent) => {
    event.preventDefault();
    setProfileFeedback(null);
    const res = updateProfile({
      name: profileName,
      email: profileEmail,
      stage: profileStage,
      primaryRoute: profileRoute,
      preferences: profilePrefs,
    });
    if (!res.ok) {
      setProfileFeedback({ type: "error", text: res.error });
      return;
    }
    setProfileFeedback({
      type: "ok",
      text: "Cambios guardados en tu perfil.",
    });
  };

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 text-sm text-ink-muted">
        Cargando información de cuenta...
      </div>
    );
  }

  // =========================================================================
  // VISTA SIN SESIÓN: INICIAR SESIÓN / CREAR CUENTA
  // =========================================================================
  if (!account) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Manejo de cuenta
            </p>
            <h1 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
              Tu espacio de estudio en Autonomía de la Mano
            </h1>
            <p className="mt-3 text-base text-ink-muted leading-relaxed">
              Guarda módulos en tu lista personal, registra qué estás estudiando
              y mantén tus preferencias de ruta en un solo lugar.
            </p>

            <div className="mt-6 rounded-xl border border-border-subtle bg-surface p-5">
              <p className="text-sm font-semibold text-ink">
                Probar el portal al instante
              </p>
              <p className="mt-1 text-xs text-ink-muted leading-relaxed">
                Si quieres explorar la vista de cuenta antes de registrar tus
                datos, entra con una cuenta de ejemplo precargada.
              </p>
              <button
                type="button"
                onClick={handleDemoLogin}
                className="mt-4 w-full rounded-lg border border-border-subtle bg-paper px-4 py-2 text-xs font-semibold text-ink hover:border-border-strong transition-colors cursor-pointer"
              >
                Entrar con cuenta demo
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8">
              <div
                role="tablist"
                aria-label="Opciones de acceso"
                className="grid grid-cols-2 gap-2 rounded-xl bg-paper p-1 border border-border-subtle"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={authMode === "login"}
                  onClick={() => {
                    setAuthMode("login");
                    setAuthError(null);
                  }}
                  className={`rounded-lg py-2 text-sm font-semibold transition-colors cursor-pointer ${
                    authMode === "login"
                      ? "bg-surface text-ink shadow-xs"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  Iniciar sesión
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={authMode === "register"}
                  onClick={() => {
                    setAuthMode("register");
                    setAuthError(null);
                  }}
                  className={`rounded-lg py-2 text-sm font-semibold transition-colors cursor-pointer ${
                    authMode === "register"
                      ? "bg-surface text-ink shadow-xs"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  Crear cuenta gratis
                </button>
              </div>

              <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
                {authMode === "register" && (
                  <div>
                    <label
                      htmlFor="auth-name"
                      className="block text-xs font-semibold text-ink mb-1.5"
                    >
                      Nombre completo
                    </label>
                    <input
                      id="auth-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ej. Diego Hernández"
                      className="w-full rounded-lg border border-border-subtle bg-paper px-3.5 py-2.5 text-sm text-ink"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="auth-email"
                    className="block text-xs font-semibold text-ink mb-1.5"
                  >
                    Correo electrónico
                  </label>
                  <input
                    id="auth-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu.correo@ejemplo.com"
                    className="w-full rounded-lg border border-border-subtle bg-paper px-3.5 py-2.5 text-sm text-ink"
                  />
                </div>

                <div>
                  <label
                    htmlFor="auth-password"
                    className="block text-xs font-semibold text-ink mb-1.5"
                  >
                    Contraseña
                  </label>
                  <input
                    id="auth-password"
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    className="w-full rounded-lg border border-border-subtle bg-paper px-3.5 py-2.5 text-sm text-ink"
                  />
                </div>

                {authMode === "register" && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="auth-stage"
                        className="block text-xs font-semibold text-ink mb-1.5"
                      >
                        Etapa educativa
                      </label>
                      <select
                        id="auth-stage"
                        value={stage}
                        onChange={(e) => setStage(e.target.value as StudyStage)}
                        className="w-full rounded-lg border border-border-subtle bg-paper px-3.5 py-2.5 text-sm text-ink"
                      >
                        <option value="Preparatoria">Preparatoria</option>
                        <option value="Universidad">Universidad</option>
                        <option value="Autodidacta">Autodidacta</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="auth-route"
                        className="block text-xs font-semibold text-ink mb-1.5"
                      >
                        Ruta de interés principal
                      </label>
                      <select
                        id="auth-route"
                        value={primaryRoute}
                        onChange={(e) =>
                          setPrimaryRoute(e.target.value as RouteId)
                        }
                        className="w-full rounded-lg border border-border-subtle bg-paper px-3.5 py-2.5 text-sm text-ink"
                      >
                        {LEARNING_ROUTES.map((route) => (
                          <option key={route.id} value={route.id}>
                            {route.shortTitle}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                {authError && (
                  <p
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
                  >
                    {authError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover transition-colors cursor-pointer"
                >
                  {authMode === "register"
                    ? "Crear cuenta gratuita"
                    : "Entrar a mi cuenta"}
                </button>

                <p className="text-xs text-ink-muted leading-relaxed">
                  En esta versión inicial tu perfil y avance se guardan de forma
                  local en este navegador, sin cobros ni datos bancarios.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VISTA CON SESIÓN: MIS MÓDULOS / PERFIL / MI PLAN
  // =========================================================================
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-12">
      <header className="flex flex-col gap-4 border-b border-border-subtle pb-7 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Portal de cuenta · {account.stage}
          </p>
          <h1 className="mt-1.5 font-serif text-3xl font-semibold text-ink sm:text-4xl">
            Hola, {account.name}
          </h1>
          <p className="mt-1 text-sm text-ink-muted">{account.email}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-md bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800">
            {account.planName}
          </span>
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border-subtle bg-surface px-3.5 py-2 text-xs font-semibold text-ink hover:border-border-strong cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            Cerrar sesión
          </button>
        </div>
      </header>

      {/* Navegación por pestañas */}
      <div
        role="tablist"
        aria-label="Secciones de mi cuenta"
        className="mt-6 flex flex-wrap gap-2 border-b border-border-subtle pb-4"
      >
        <button
          type="button"
          role="tab"
          id="tab-modulos"
          aria-selected={activeTab === "modulos"}
          aria-controls="panel-modulos"
          onClick={() => setActiveTab("modulos")}
          className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
            activeTab === "modulos"
              ? "bg-ink text-white"
              : "border border-border-subtle bg-surface text-ink-muted hover:text-ink"
          }`}
        >
          Mis módulos ({counts.total})
        </button>

        <button
          type="button"
          role="tab"
          id="tab-perfil"
          aria-selected={activeTab === "perfil"}
          aria-controls="panel-perfil"
          onClick={() => setActiveTab("perfil")}
          className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
            activeTab === "perfil"
              ? "bg-ink text-white"
              : "border border-border-subtle bg-surface text-ink-muted hover:text-ink"
          }`}
        >
          Perfil y preferencias
        </button>

        <button
          type="button"
          role="tab"
          id="tab-plan"
          aria-selected={activeTab === "plan"}
          aria-controls="panel-plan"
          onClick={() => setActiveTab("plan")}
          className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
            activeTab === "plan"
              ? "bg-ink text-white"
              : "border border-border-subtle bg-surface text-ink-muted hover:text-ink"
          }`}
        >
          Mi plan
        </button>
      </div>

      {/* PANEL 1: MIS MÓDULOS */}
      {activeTab === "modulos" && (
        <section
          role="tabpanel"
          id="panel-modulos"
          aria-labelledby="tab-modulos"
          className="mt-8"
        >
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-border-subtle bg-surface p-5">
              <p className="text-xs text-ink-muted">Módulos guardados</p>
              <p className="mt-1 font-serif text-3xl font-semibold text-ink">
                {counts.total}
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                de {COURSE_MODULES.length} disponibles en el catálogo
              </p>
            </div>
            <div className="rounded-xl border border-border-subtle bg-surface p-5">
              <p className="text-xs text-ink-muted">En curso</p>
              <p className="mt-1 font-serif text-3xl font-semibold text-accent">
                {counts.enCurso}
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                Temas activos actualmente
              </p>
            </div>
            <div className="rounded-xl border border-border-subtle bg-surface p-5">
              <p className="text-xs text-ink-muted">Completados</p>
              <p className="mt-1 font-serif text-3xl font-semibold text-emerald-700">
                {counts.completados}
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                Fichas marcadas como terminadas
              </p>
            </div>
          </div>

          {savedModulesList.length > 0 ? (
            <>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-serif text-2xl font-semibold text-ink">
                  Lista de estudio
                </h2>
                <div className="flex flex-wrap gap-2">
                  {(
                    ["todos", "pendiente", "en-curso", "completado"] as StatusFilter[]
                  ).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatusFilter(st)}
                      aria-pressed={statusFilter === st}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium cursor-pointer ${
                        statusFilter === st
                          ? "bg-ink text-white"
                          : "border border-border-subtle bg-surface text-ink-muted hover:text-ink"
                      }`}
                    >
                      {st === "todos" ? "Todos" : STATUS_LABELS[st]}
                    </button>
                  ))}
                </div>
              </div>

              {filteredSavedModules.length > 0 ? (
                <div className="mt-5 space-y-3">
                  {filteredSavedModules.map((item) => (
                    <article
                      key={item.slug}
                      className="rounded-xl border border-border-subtle bg-surface p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div>
                        <RouteBadge routeId={item.module.routeId} compact />
                        <h3 className="mt-2 font-serif text-xl font-semibold text-ink">
                          <Link
                            href={`/modulos/${item.slug}`}
                            className="hover:text-accent transition-colors"
                          >
                            {item.module.title}
                          </Link>
                        </h3>
                        <p className="mt-1 text-sm text-ink-muted">
                          {item.module.summary}
                        </p>
                        {item.completedLessons &&
                          item.completedLessons.length > 0 && (
                            <p className="mt-1.5 text-xs font-medium text-accent">
                              {item.completedLessons.length}{" "}
                              {item.completedLessons.length === 1
                                ? "lección completada"
                                : "lecciones completadas"}
                            </p>
                          )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                        <label className="sr-only" htmlFor={`estado-${item.slug}`}>
                          Estado de {item.module.title}
                        </label>
                        <select
                          id={`estado-${item.slug}`}
                          value={item.status}
                          onChange={(e) =>
                            setModuleStatus(
                              item.slug,
                              e.target.value as ModuleStatus
                            )
                          }
                          className="rounded-lg border border-border-subtle bg-paper px-3 py-2 text-xs font-medium text-ink"
                        >
                          <option value="pendiente">Pendiente</option>
                          <option value="en-curso">En curso</option>
                          <option value="completado">Completado</option>
                        </select>

                        <Link
                          href={
                            item.lastLessonSlug
                              ? `/modulos/${item.slug}/${item.lastLessonSlug}`
                              : `/modulos/${item.slug}`
                          }
                          className="rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-white hover:bg-accent-hover transition-colors"
                        >
                          Continuar
                        </Link>

                        <button
                          type="button"
                          onClick={() => toggleSaveModule(item.slug)}
                          aria-label={`Quitar ${item.module.title} de guardados`}
                          className="rounded-lg border border-border-subtle bg-paper p-2 text-ink-muted hover:text-ink cursor-pointer"
                        >
                          <BookmarkMinus className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="mt-6 rounded-xl border border-border-subtle bg-surface p-6 text-sm text-ink-muted">
                  No tienes módulos guardados con el estado seleccionado.
                </p>
              )}
            </>
          ) : (
            <div className="mt-8 rounded-2xl border border-border-subtle bg-surface p-8 text-center">
              <h2 className="font-serif text-2xl font-semibold text-ink">
                Todavía no guardas módulos en tu cuenta
              </h2>
              <p className="mt-2 text-sm text-ink-muted max-w-md mx-auto">
                Explora el catálogo y pulsa Guardar en las guías que quieras
                revisar esta semana.
              </p>
              <Link
                href="/catalogo"
                className="mt-5 inline-flex items-center justify-center rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover"
              >
                Ir al catálogo
              </Link>
            </div>
          )}
        </section>
      )}

      {/* PANEL 2: PERFIL Y PREFERENCIAS */}
      {activeTab === "perfil" && (
        <section
          role="tabpanel"
          id="panel-perfil"
          aria-labelledby="tab-perfil"
          className="mt-8 max-w-2xl"
        >
          <form
            onSubmit={handleProfileSave}
            className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8 space-y-5"
          >
            <div>
              <h2 className="font-serif text-2xl font-semibold text-ink">
                Datos personales y ruta
              </h2>
              <p className="mt-1 text-sm text-ink-muted">
                Actualiza tu información académica y tus preferencias de avisos.
              </p>
            </div>

            <div>
              <label
                htmlFor="prof-name"
                className="block text-xs font-semibold text-ink mb-1.5"
              >
                Nombre
              </label>
              <input
                id="prof-name"
                type="text"
                required
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
                className="w-full rounded-lg border border-border-subtle bg-paper px-3.5 py-2.5 text-sm text-ink"
              />
            </div>

            <div>
              <label
                htmlFor="prof-email"
                className="block text-xs font-semibold text-ink mb-1.5"
              >
                Correo electrónico
              </label>
              <input
                id="prof-email"
                type="email"
                required
                value={profileEmail}
                onChange={(e) => setProfileEmail(e.target.value)}
                className="w-full rounded-lg border border-border-subtle bg-paper px-3.5 py-2.5 text-sm text-ink"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="prof-stage"
                  className="block text-xs font-semibold text-ink mb-1.5"
                >
                  Etapa educativa
                </label>
                <select
                  id="prof-stage"
                  value={profileStage}
                  onChange={(e) =>
                    setProfileStage(e.target.value as StudyStage)
                  }
                  className="w-full rounded-lg border border-border-subtle bg-paper px-3.5 py-2.5 text-sm text-ink"
                >
                  <option value="Preparatoria">Preparatoria</option>
                  <option value="Universidad">Universidad</option>
                  <option value="Autodidacta">Autodidacta</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="prof-route"
                  className="block text-xs font-semibold text-ink mb-1.5"
                >
                  Ruta de interés principal
                </label>
                <select
                  id="prof-route"
                  value={profileRoute}
                  onChange={(e) => setProfileRoute(e.target.value as RouteId)}
                  className="w-full rounded-lg border border-border-subtle bg-paper px-3.5 py-2.5 text-sm text-ink"
                >
                  {LEARNING_ROUTES.map((route) => (
                    <option key={route.id} value={route.id}>
                      {route.shortTitle}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <fieldset className="pt-4 border-t border-border-subtle space-y-3">
              <legend className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Preferencias de avisos
              </legend>

              <label className="flex items-start gap-3 text-sm text-ink cursor-pointer">
                <input
                  type="checkbox"
                  checked={profilePrefs.notifyNewModules}
                  onChange={(e) =>
                    setProfilePrefs({
                      ...profilePrefs,
                      notifyNewModules: e.target.checked,
                    })
                  }
                  className="mt-1 h-4 w-4 rounded border-border-strong accent-accent"
                />
                <span>Avisarme cuando se agreguen nuevos módulos al catálogo</span>
              </label>

              <label className="flex items-start gap-3 text-sm text-ink cursor-pointer">
                <input
                  type="checkbox"
                  checked={profilePrefs.notifyProLaunch}
                  onChange={(e) =>
                    setProfilePrefs({
                      ...profilePrefs,
                      notifyProLaunch: e.target.checked,
                    })
                  }
                  className="mt-1 h-4 w-4 rounded border-border-strong accent-accent"
                />
                <span>Recibir aviso cuando esté disponible el Plan Pro</span>
              </label>

              <label className="flex items-start gap-3 text-sm text-ink cursor-pointer">
                <input
                  type="checkbox"
                  checked={profilePrefs.weeklyStudyReminder}
                  onChange={(e) =>
                    setProfilePrefs({
                      ...profilePrefs,
                      weeklyStudyReminder: e.target.checked,
                    })
                  }
                  className="mt-1 h-4 w-4 rounded border-border-strong accent-accent"
                />
                <span>Recordatorio semanal para revisar mis módulos en curso</span>
              </label>
            </fieldset>

            {profileFeedback && (
              <p
                role="status"
                aria-live="polite"
                className={`text-sm font-medium ${
                  profileFeedback.type === "ok"
                    ? "text-emerald-700"
                    : "text-red-700"
                }`}
              >
                {profileFeedback.text}
              </p>
            )}

            <button
              type="submit"
              className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover transition-colors cursor-pointer"
            >
              Guardar cambios
            </button>
          </form>
        </section>
      )}

      {/* PANEL 3: MI PLAN */}
      {activeTab === "plan" && (
        <section
          role="tabpanel"
          id="panel-plan"
          aria-labelledby="tab-plan"
          className="mt-8 grid gap-6 lg:grid-cols-12"
        >
          <div className="lg:col-span-7 rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Suscripción actual
              </span>
              <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                Activo · Gratis
              </span>
            </div>

            <h2 className="mt-3 font-serif text-2xl font-semibold text-ink">
              {account.planName}
            </h2>
            <p className="mt-1 text-xs text-ink-muted">
              Miembro desde{" "}
              {new Date(account.createdAt).toLocaleDateString("es-MX", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>

            <ul className="mt-6 space-y-2.5 text-sm text-ink">
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 mt-0.5 text-accent shrink-0" aria-hidden="true" />
                <span>Acceso completo a los 17 módulos iniciales</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 mt-0.5 text-accent shrink-0" aria-hidden="true" />
                <span>Guardado de módulos y seguimiento de estados</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 mt-0.5 text-accent shrink-0" aria-hidden="true" />
                <span>Sin método de pago ni renovaciones pendientes</span>
              </li>
            </ul>

            {(isOnWaitlist("Plan Pro") ||
              isOnWaitlist("Plan Docente y Grupos")) && (
              <div className="mt-6 rounded-xl border border-border-subtle bg-paper p-4 text-xs text-ink">
                Tienes aviso solicitado para futuros lanzamientos de{" "}
                <strong>
                  {[
                    isOnWaitlist("Plan Pro") ? "Plan Pro" : null,
                    isOnWaitlist("Plan Docente y Grupos")
                      ? "Plan Docente y Grupos"
                      : null,
                  ]
                    .filter(Boolean)
                    .join(" y ")}
                </strong>
                .
              </div>
            )}
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-border-subtle bg-surface p-6 flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-xl font-semibold text-ink">
                Gestión futura de pagos
              </h3>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                Cuando se habiliten el Plan Pro y el Plan Docente, aquí podrás
                cambiar de nivel, consultar comprobantes o cancelar en
                cualquier momento.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-border-subtle flex flex-col gap-3">
              <Link
                href="/planes"
                className="w-full rounded-lg border border-border-subtle bg-paper px-4 py-2.5 text-center text-sm font-semibold text-ink hover:border-border-strong transition-colors"
              >
                Ver comparativa de planes
              </Link>
              <button
                type="button"
                onClick={logout}
                className="w-full rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-800 hover:bg-red-100 transition-colors cursor-pointer"
              >
                Cerrar sesión
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
