import Link from "next/link";

export function Footer() {
  return (
    <footer className="no-print border-t border-sand bg-cream/60 mt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
        <div>
          <p className="font-serif text-lg font-semibold text-ink">Maki Ayacucho</p>
          <p className="mt-2 text-muted leading-relaxed">
            Vendemos artesanía ayacuchana directo del taller al comprador, con la historia del artesano y un QR que prueba que cada pieza es auténtica.
          </p>
        </div>
        <div>
          <p className="font-semibold text-ink">Explorar</p>
          <ul className="mt-2 space-y-1.5 text-muted">
            <li>
              <Link href="/" className="hover:text-ink">
                Catálogo de piezas
              </Link>
            </li>
            <li>
              <Link href="/artesanos" className="hover:text-ink">
                Talleres y artesanos
              </Link>
            </li>
            <li>
              <Link href="/verificar" className="hover:text-ink">
                Verificar autenticidad por QR
              </Link>
            </li>
            <li>
              <Link href="/publicar" className="hover:text-ink">
                Publicar pieza (prueba piloto)
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-ink">Propiedad intelectual y autoría</p>
          <p className="mt-2 text-muted leading-relaxed">
            Cada artesano conserva la autoría y titularidad de sus obras e historias. Código fuente y diseño protegidos por derecho de autor; marca Maki Ayacucho en proceso de evaluación ante Indecopi.
          </p>
        </div>
      </div>
      <div className="border-t border-sand py-4 px-4 text-center text-xs text-muted">
        © 2026 Maki Ayacucho · Artesanía ayacuchana directo del taller · Ayacucho, Perú
      </div>
    </footer>
  );
}
