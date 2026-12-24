"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useAccount } from "@/context/AccountContext";

const NAV_ITEMS = [
  { href: "/", label: "Inicio" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/planes", label: "Planes" },
  { href: "/cuenta", label: "Mi cuenta" },
];

export function Header() {
  const pathname = usePathname();
  const { account, hydrated } = useAccount();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/catalogo") {
      return pathname.startsWith("/catalogo") || pathname.startsWith("/modulos");
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-ink hover:opacity-90 transition-opacity"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-md border border-border-subtle bg-surface"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-accent"
            >
              <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
              <path d="M8 7h8" />
              <path d="M8 11h6" />
            </svg>
          </span>
          <span className="font-serif text-lg font-semibold tracking-tight text-ink sm:text-xl">
            Autonomía de la Mano
          </span>
        </Link>

        <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-sm font-medium transition-colors ${
                  active
                    ? "text-accent underline decoration-2 underline-offset-8"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {hydrated && account ? (
            <Link
              href="/cuenta"
              className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-surface px-3.5 py-2 text-sm font-medium text-ink hover:border-border-strong transition-colors"
            >
              <span
                aria-hidden="true"
                className="flex h-5 w-5 items-center justify-center rounded-full bg-subtle text-xs font-semibold text-ink"
              >
                {account.name.charAt(0).toUpperCase()}
              </span>
              <span className="max-w-[140px] truncate">{account.name}</span>
            </Link>
          ) : (
            <Link
              href="/cuenta?mode=register"
              className="inline-flex items-center justify-center rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover active:scale-[0.98] transition-all cursor-pointer"
            >
              Empezar gratis
            </Link>
          )}
        </div>

        <button
          type="button"
          className="inline-flex md:hidden items-center justify-center rounded-lg border border-border-subtle bg-surface p-2 text-ink hover:bg-subtle cursor-pointer"
          aria-expanded={mobileOpen}
          aria-controls="menu-movil"
          aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="menu-movil"
          className="border-t border-border-subtle bg-surface px-4 py-4 md:hidden"
        >
          <nav aria-label="Menú móvil" className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-subtle text-accent font-semibold"
                      : "text-ink hover:bg-paper"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-2 pt-3 border-t border-border-subtle">
              {hydrated && account ? (
                <Link
                  href="/cuenta"
                  className="block w-full rounded-lg border border-border-subtle bg-paper px-4 py-2.5 text-center text-sm font-medium text-ink"
                >
                  Cuenta de {account.name}
                </Link>
              ) : (
                <Link
                  href="/cuenta?mode=register"
                  className="block w-full rounded-lg bg-accent px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-accent-hover"
                >
                  Empezar gratis
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
