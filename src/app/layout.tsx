import type { Metadata } from "next";
import {
  JetBrains_Mono,
  Newsreader,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { AccountProvider } from "@/context/AccountContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "Autonomía de la Mano | Plataforma de estudio, IA y productividad",
    template: "%s | Autonomía de la Mano",
  },
  description:
    "Guías prácticas para estudiantes de preparatoria, universidad y estudio independiente: inteligencia artificial, métodos de examen, Office, tiempo y finanzas personales.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${newsreader.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-paper text-ink">
        <a href="#contenido-principal" className="skip-link">
          Saltar al contenido principal
        </a>
        <AccountProvider>
          <Header />
          <main id="contenido-principal" className="flex-1">
            {children}
          </main>
          <Footer />
        </AccountProvider>
      </body>
    </html>
  );
}
