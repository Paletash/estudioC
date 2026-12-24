import React from "react";
import type { Metadata } from "next";
import { PlansClient } from "@/components/PlansClient";

export const metadata: Metadata = {
  title: "Planes",
  description:
    "Conoce el acceso gratuito activo del Plan Estudiante y los planes futuros de Autonomía de la Mano.",
};

export default function PlansPage() {
  return <PlansClient />;
}
