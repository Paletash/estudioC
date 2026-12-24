"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Check, ChevronDown, ChevronUp, X } from "lucide-react";
import { useAccount } from "@/context/AccountContext";
import { StudyStage } from "@/types/platform";

const COMPARISON_ROWS = [
  {
    feature: "Acceso a los 17 módulos base (4 rutas)",
    free: "Incluido",
    pro: "Incluido",
    group: "Incluido",
  },
  {
    feature: "Guardado de módulos y seguimiento de avance",
    free: "Incluido",
    pro: "Incluido",
    group: "Incluido",
  },
  {
    feature: "Recursos y plantillas copiables iniciales",
    free: "Incluido",
    pro: "Incluido",
    group: "Incluido",
  },
  {
    feature: "Paquetes de plantillas avanzadas (Excel, Office y finanzas)",
    free: "—",
    pro: "Próximamente",
    group: "Próximamente",
  },
  {
    feature: "Biblioteca ampliada de flujos IA + apps y rutas por carrera",
    free: "—",
    pro: "Próximamente",
    group: "Próximamente",
  },
  {
    feature: "Recursos de planeación de clases y accesos para grupos",
    free: "—",
    pro: "—",
    group: "Próximamente",
  },
];

const FAQS = [
  {
    q: "¿Necesito ingresar una tarjeta bancaria para empezar?",
    a: "No. En esta etapa inicial el Plan Estudiante es gratuito y no solicita datos de pago ni suscripciones automáticas.",
  },
  {
    q: "¿Qué pasará con mis módulos guardados cuando existan planes de pago?",
    a: "Tu cuenta gratuita conservará los 17 módulos base y tu historial guardado. Los planes futuros sumarán herramientas y materiales opcionales.",
  },
  {
    q: "¿Cuándo estarán disponibles el Plan Pro y el Plan Docente?",
    a: "Se habilitarán en una segunda etapa una vez consolidado el catálogo inicial. Puedes dejar tu correo en el botón de aviso para enterarte primero.",
  },
  {
    q: "¿Puedo usar los módulos para preparatoria, universidad o estudio por mi cuenta?",
    a: "Sí. Cada ficha indica el nivel de entrada (Inicial o Intermedio) y ejemplos adaptables tanto a tareas escolares como a proyectos independientes.",
  },
];

export function PlansClient() {
  const { account, hydrated, joinWaitlist, isOnWaitlist } = useAccount();

  const [selectedWaitlistPlan, setSelectedWaitlistPlan] = useState<
    "Plan Pro" | "Plan Docente y Grupos" | null
  >(null);
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [waitlistStage, setWaitlistStage] = useState<StudyStage>("Universidad");
  const [waitlistMsg, setWaitlistMsg] = useState<{
    type: "ok" | "error";
    text: string;
  } | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    if (hydrated && account) {
      setWaitlistEmail(account.email);
      setWaitlistStage(account.stage);
    }
  }, [hydrated, account]);

  useEffect(() => {
    if (!selectedWaitlistPlan) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedWaitlistPlan(null);
        setWaitlistMsg(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedWaitlistPlan]);

  const handleWaitlistSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!selectedWaitlistPlan) return;
    const res = joinWaitlist({
      plan: selectedWaitlistPlan,
      email: waitlistEmail,
      stage: waitlistStage,
    });
    if (!res.ok) {
      setWaitlistMsg({ type: "error", text: res.error });
      return;
    }
    setWaitlistMsg({
      type: "ok",
      text: `Listo. Registramos tu correo para avisarte cuando ${selectedWaitlistPlan} esté disponible.`,
    });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
      {/* Cabecera */}
      <header className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          Acceso transparente
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
          Planes pensados para empezar gratis hoy
        </h1>
        <p className="mt-3 text-base text-ink-muted leading-relaxed">
          Durante el lanzamiento de Autonomía de la Mano los 17 módulos base son
          gratuitos y sin tarjeta. Aquí puedes consultar qué incluye el acceso
          actual y qué opciones opcionales se preparan para la siguiente etapa.
        </p>
      </header>

      {/* Tarjetas de planes */}
      <section
        aria-label="Opciones de planes"
        className="mt-10 grid gap-6 lg:grid-cols-3"
      >
        {/* Plan Estudiante */}
        <article className="rounded-2xl border-2 border-accent bg-surface p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                Activo ahora
              </span>
              <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                Sin tarjeta
              </span>
            </div>

            <h2 className="mt-3 font-serif text-2xl font-semibold text-ink">
              Plan Estudiante
            </h2>
            <p className="mt-2 flex items-baseline gap-1.5">
              <span className="font-serif text-4xl font-semibold text-ink">
                $0
              </span>
              <span className="text-sm text-ink-muted">/ acceso base</span>
            </p>
            <p className="mt-3 text-sm text-ink-muted leading-relaxed">
              Acceso completo al catálogo inicial y herramientas de seguimiento
              personal en tu cuenta.
            </p>

            <ul className="mt-6 space-y-2.5 text-sm text-ink">
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 mt-0.5 text-accent shrink-0" aria-hidden="true" />
                <span>Acceso a los 17 módulos en las 4 rutas</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 mt-0.5 text-accent shrink-0" aria-hidden="true" />
                <span>Buscador y filtros por nivel o tema</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 mt-0.5 text-accent shrink-0" aria-hidden="true" />
                <span>Guardado de módulos y estados de progreso</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 mt-0.5 text-accent shrink-0" aria-hidden="true" />
                <span>Plantillas y prompts copiables en cada ficha</span>
              </li>
            </ul>
          </div>

          <div className="mt-8">
            {hydrated && account ? (
              <Link
                href="/cuenta?tab=plan"
                className="block w-full rounded-lg border border-accent bg-blue-50 px-4 py-2.5 text-center text-sm font-semibold text-accent"
              >
                Tu plan actual (Activo)
              </Link>
            ) : (
              <Link
                href="/cuenta?mode=register"
                className="block w-full rounded-lg bg-accent px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-accent-hover transition-colors"
              >
                Crear cuenta gratis
              </Link>
            )}
          </div>
        </article>

        {/* Plan Pro */}
        <article className="editorial-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Próximamente
              </span>
              <span className="rounded-md bg-subtle px-2.5 py-1 text-xs font-medium text-ink-muted">
                Fase 2
              </span>
            </div>

            <h2 className="mt-3 font-serif text-2xl font-semibold text-ink">
              Plan Pro
            </h2>
            <p className="mt-2 font-serif text-2xl font-medium text-ink-muted">
              Precio por definir
            </p>
            <p className="mt-3 text-sm text-ink-muted leading-relaxed">
              Pensado para estudiantes universitarios y autodidactas que buscan
              plantillas listas y automatizaciones paso a paso.
            </p>

            <ul className="mt-6 space-y-2.5 text-sm text-ink">
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 mt-0.5 text-ink-muted shrink-0" aria-hidden="true" />
                <span>Todo lo incluido en el Plan Estudiante</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 mt-0.5 text-ink-muted shrink-0" aria-hidden="true" />
                <span>Paquetes descargables de Excel, finanzas y estudio</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 mt-0.5 text-ink-muted shrink-0" aria-hidden="true" />
                <span>Flujos ampliados para unir IAs con tus apps</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 mt-0.5 text-ink-muted shrink-0" aria-hidden="true" />
                <span>Rutas guiadas por etapa y recordatorios inteligentes</span>
              </li>
            </ul>
          </div>

          <div className="mt-8">
            <button
              type="button"
              onClick={() => {
                setSelectedWaitlistPlan("Plan Pro");
                setWaitlistMsg(null);
              }}
              className="w-full rounded-lg border border-border-subtle bg-paper px-4 py-2.5 text-sm font-semibold text-ink hover:border-border-strong transition-colors cursor-pointer"
            >
              {hydrated && isOnWaitlist("Plan Pro")
                ? "Aviso solicitado para Plan Pro"
                : "Avisarme cuando salga"}
            </button>
          </div>
        </article>

        {/* Plan Docente y Grupos */}
        <article className="editorial-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Próximamente
              </span>
              <span className="rounded-md bg-subtle px-2.5 py-1 text-xs font-medium text-ink-muted">
                Fase 2
              </span>
            </div>

            <h2 className="mt-3 font-serif text-2xl font-semibold text-ink">
              Plan Docente y Grupos
            </h2>
            <p className="mt-2 font-serif text-2xl font-medium text-ink-muted">
              Por grupo o academia
            </p>
            <p className="mt-3 text-sm text-ink-muted leading-relaxed">
              Diseñado para docentes, tutores y grupos de estudio que
              comparten planeaciones, rúbricas y guías prácticas.
            </p>

            <ul className="mt-6 space-y-2.5 text-sm text-ink">
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 mt-0.5 text-ink-muted shrink-0" aria-hidden="true" />
                <span>Acceso grupal para salones o equipos de estudio</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 mt-0.5 text-ink-muted shrink-0" aria-hidden="true" />
                <span>Plantillas extendidas de planeación de clases</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 mt-0.5 text-ink-muted shrink-0" aria-hidden="true" />
                <span>Bancos de ejercicios y rúbricas editables</span>
              </li>
            </ul>
          </div>

          <div className="mt-8">
            <button
              type="button"
              onClick={() => {
                setSelectedWaitlistPlan("Plan Docente y Grupos");
                setWaitlistMsg(null);
              }}
              className="w-full rounded-lg border border-border-subtle bg-paper px-4 py-2.5 text-sm font-semibold text-ink hover:border-border-strong transition-colors cursor-pointer"
            >
              {hydrated && isOnWaitlist("Plan Docente y Grupos")
                ? "Información solicitada"
                : "Solicitar información"}
            </button>
          </div>
        </article>
      </section>

      {/* Formulario inline de lista de espera */}
      {selectedWaitlistPlan && (
        <section
          aria-label="Registro de interés"
          className="mt-8 rounded-2xl border border-accent/40 bg-surface p-6"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                Aviso de lanzamiento
              </p>
              <h2 className="mt-1 font-serif text-xl font-semibold text-ink">
                Recibir aviso de {selectedWaitlistPlan}
              </h2>
              <p className="mt-1 text-sm text-ink-muted">
                No genera ningún cobro. Solo guardamos tu interés para avisarte
                cuando se habilite.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedWaitlistPlan(null)}
              aria-label="Cerrar formulario de aviso"
              className="rounded-lg p-1.5 text-ink-muted hover:bg-paper hover:text-ink cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <form
            onSubmit={handleWaitlistSubmit}
            className="mt-5 grid gap-4 sm:grid-cols-12 sm:items-end"
          >
            <div className="sm:col-span-5">
              <label
                htmlFor="waitlist-email"
                className="block text-xs font-semibold text-ink mb-1.5"
              >
                Correo electrónico
              </label>
              <input
                id="waitlist-email"
                type="email"
                required
                value={waitlistEmail}
                onChange={(e) => setWaitlistEmail(e.target.value)}
                placeholder="tu.correo@ejemplo.com"
                className="w-full rounded-lg border border-border-subtle bg-paper px-3.5 py-2 text-sm text-ink"
              />
            </div>

            <div className="sm:col-span-4">
              <label
                htmlFor="waitlist-stage"
                className="block text-xs font-semibold text-ink mb-1.5"
              >
                Etapa actual
              </label>
              <select
                id="waitlist-stage"
                value={waitlistStage}
                onChange={(e) => setWaitlistStage(e.target.value as StudyStage)}
                className="w-full rounded-lg border border-border-subtle bg-paper px-3.5 py-2 text-sm text-ink"
              >
                <option value="Preparatoria">Preparatoria</option>
                <option value="Universidad">Universidad</option>
                <option value="Autodidacta">Autodidacta</option>
              </select>
            </div>

            <div className="sm:col-span-3">
              <button
                type="submit"
                className="w-full rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover cursor-pointer"
              >
                Guardar aviso
              </button>
            </div>
          </form>

          {waitlistMsg && (
            <p
              role="status"
              aria-live="polite"
              className={`mt-3 text-sm font-medium ${
                waitlistMsg.type === "ok" ? "text-emerald-700" : "text-red-700"
              }`}
            >
              {waitlistMsg.text}
            </p>
          )}
        </section>
      )}

      {/* Tabla comparativa */}
      <section aria-labelledby="comparativa-planes" className="mt-14">
        <h2
          id="comparativa-planes"
          className="font-serif text-2xl font-semibold text-ink"
        >
          Comparativa rápida
        </h2>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-border-subtle bg-surface">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border-subtle bg-paper">
                <th scope="col" className="px-5 py-3.5 font-semibold text-ink">
                  Funcionalidad
                </th>
                <th scope="col" className="px-5 py-3.5 font-semibold text-accent">
                  Estudiante (Hoy)
                </th>
                <th scope="col" className="px-5 py-3.5 font-semibold text-ink">
                  Pro (Futuro)
                </th>
                <th scope="col" className="px-5 py-3.5 font-semibold text-ink">
                  Docente (Futuro)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature}>
                  <th
                    scope="row"
                    className="px-5 py-3.5 font-normal text-ink"
                  >
                    {row.feature}
                  </th>
                  <td className="px-5 py-3.5 font-medium text-ink">
                    {row.free}
                  </td>
                  <td className="px-5 py-3.5 text-ink-muted">{row.pro}</td>
                  <td className="px-5 py-3.5 text-ink-muted">{row.group}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Preguntas frecuentes */}
      <section aria-labelledby="preguntas-planes" className="mt-14 max-w-3xl">
        <h2
          id="preguntas-planes"
          className="font-serif text-2xl font-semibold text-ink"
        >
          Preguntas frecuentes
        </h2>
        <div className="mt-5 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            const faqId = `faq-panel-${idx}`;
            return (
              <div
                key={item.q}
                className="rounded-xl border border-border-subtle bg-surface overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={faqId}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-ink hover:bg-paper/60 cursor-pointer"
                >
                  <span>{item.q}</span>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
                  )}
                </button>
                {isOpen && (
                  <div
                    id={faqId}
                    className="border-t border-border-subtle bg-paper/40 px-5 py-4 text-sm text-ink-muted leading-relaxed"
                  >
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
