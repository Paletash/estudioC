import React, { Suspense } from "react";
import type { Metadata } from "next";
import { AccountClient } from "@/components/AccountClient";

export const metadata: Metadata = {
  title: "Mi cuenta",
  description:
    "Administra tus módulos guardados, tu progreso de estudio, tus preferencias y el estado de tu plan en Autonomía de la Mano.",
};

export default function AccountPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 text-sm text-ink-muted">
          Cargando portal de cuenta...
        </div>
      }
    >
      <AccountClient />
    </Suspense>
  );
}
