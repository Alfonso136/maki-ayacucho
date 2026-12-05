"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { QrCode, Search, ShieldCheck } from "lucide-react";
import { useMarketplace } from "@/context/MarketplaceContext";

export default function VerifyIndexPage() {
  const router = useRouter();
  const { pieces, getArtisanBySlug } = useMarketplace();
  const [code, setCode] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = code.trim().toUpperCase();
    if (!cleaned) return;
    router.push(`/verificar/${encodeURIComponent(cleaned)}`);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10 sm:py-14">
      <div className="rounded-3xl border border-sand bg-white p-6 sm:p-10 shadow-2xs text-center">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-sage-soft text-sage flex items-center justify-center">
          <QrCode className="w-7 h-7" />
        </div>
        <h1 className="mt-4 font-serif text-3xl sm:text-4xl font-semibold text-ink">
          Verificar autenticidad de una pieza
        </h1>
        <p className="mt-2.5 max-w-xl mx-auto text-sm sm:text-base text-muted leading-relaxed">
          Cada obra registrada en Maki Ayacucho lleva una etiqueta física con un código único. Escanea el QR con tu celular o ingresa el código para consultar quién la elaboró y su historia.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-7 max-w-md mx-auto flex flex-col sm:flex-row gap-2.5"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Ej. MAKI-RET-001"
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-sand bg-paper text-sm font-mono uppercase text-ink focus:outline-none focus:border-sage"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-3 rounded-xl bg-sage text-paper text-sm font-semibold hover:opacity-95 transition-opacity"
          >
            Verificar código
          </button>
        </form>
      </div>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink">
          Códigos registrados en el catálogo
        </h2>
        <p className="text-xs text-muted mt-1">
          Haz clic en cualquiera para ver el certificado digital que aparece al escanear su etiqueta QR.
        </p>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {pieces.map((piece) => {
            const artisan = getArtisanBySlug(piece.artisanSlug);
            return (
              <Link
                key={piece.id}
                href={`/verificar/${encodeURIComponent(piece.code)}`}
                className="flex items-center gap-3.5 p-3.5 rounded-2xl border border-sand bg-white hover:border-sage transition-colors"
              >
                <img
                  src={piece.imageUrl}
                  alt={piece.title}
                  className="w-14 h-14 rounded-xl object-cover shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-sage shrink-0" />
                    <span className="font-mono text-xs font-semibold text-sage">
                      {piece.code}
                    </span>
                  </div>
                  <p className="font-semibold text-sm text-ink truncate">
                    {piece.title}
                  </p>
                  <p className="text-xs text-muted truncate">
                    {artisan?.name || "Taller de Ayacucho"}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
