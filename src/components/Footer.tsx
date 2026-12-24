import Link from "next/link";
import { LEARNING_ROUTES } from "@/data/routes";

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-surface mt-20">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-serif text-lg font-semibold text-ink">
              Autonomía de la Mano
            </p>
            <p className="mt-2.5 text-sm text-ink-muted max-w-xs leading-relaxed">
              Guías prácticas y plantillas para estudiantes de preparatoria,
              universidad y estudio independiente.
            </p>
            <p className="mt-4 text-xs text-ink-muted">
              Acceso base gratuito activo · Versión inicial de plataforma
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-ink">
              Rutas de aprendizaje
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {LEARNING_ROUTES.map((route) => (
                <li key={route.id}>
                  <Link
                    href={`/catalogo?ruta=${route.id}`}
                    className="text-ink-muted hover:text-accent transition-colors"
                  >
                    {route.order}. {route.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-ink">
              Plataforma y cuenta
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  href="/catalogo"
                  className="text-ink-muted hover:text-accent transition-colors"
                >
                  Catálogo completo (17 módulos)
                </Link>
              </li>
              <li>
                <Link
                  href="/planes"
                  className="text-ink-muted hover:text-accent transition-colors"
                >
                  Planes y acceso gratuito
                </Link>
              </li>
              <li>
                <Link
                  href="/cuenta"
                  className="text-ink-muted hover:text-accent transition-colors"
                >
                  Manejo de cuenta y progreso
                </Link>
              </li>
            </ul>
            <p className="mt-5 text-xs text-ink-muted leading-relaxed">
              Contacto editorial: hola@autonomiadelamano.edu (prototipo) · El
              contenido financiero tiene carácter estrictamente educativo.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border-subtle pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Autonomía de la Mano. Todos los derechos reservados.</p>
          <p>Diseño editorial en modo claro · Progreso guardado en tu navegador</p>
        </div>
      </div>
    </footer>
  );
}
