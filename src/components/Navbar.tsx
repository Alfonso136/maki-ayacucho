"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, PlusCircle, QrCode, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Catálogo" },
  { href: "/artesanos", label: "Artesanos" },
  { href: "/verificar", label: "Verificar QR" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-sand bg-paper/95 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="h-9 w-9 rounded-lg bg-clay text-paper flex items-center justify-center font-serif text-lg font-semibold shadow-xs group-hover:bg-clay-dark transition-colors">
            M
          </span>
          <div className="leading-tight">
            <span className="font-serif text-lg font-semibold tracking-tight text-ink block">
              Maki Ayacucho
            </span>
            <span className="text-[11px] text-muted hidden sm:block">
              Directo del taller al comprador
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? "bg-clay text-paper shadow-xs"
                    : "text-ink/80 hover:text-clay hover:bg-clay/10 active:bg-clay active:text-paper"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <Link
            href="/verificar"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-sand text-sm font-medium text-ink hover:bg-cream transition-colors"
          >
            <QrCode className="w-4 h-4 text-sage" />
            Escanear código
          </Link>
          <Link
            href="/publicar"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-clay text-paper text-sm font-medium hover:bg-clay-dark transition-colors shadow-xs"
          >
            <PlusCircle className="w-4 h-4" />
            Publicar pieza
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Abrir menú"
          className="md:hidden p-2 rounded-lg border border-sand text-ink hover:bg-cream"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-sand bg-paper px-4 py-3 space-y-1">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? "bg-clay text-paper"
                    : "text-ink hover:text-clay hover:bg-clay/10"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/publicar"
            onClick={() => setOpen(false)}
            className="mt-2 flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-clay text-paper text-sm font-medium"
          >
            <PlusCircle className="w-4 h-4" />
            Publicar pieza (Artesanos)
          </Link>
        </div>
      )}
    </header>
  );
}
