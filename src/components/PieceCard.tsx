"use client";

import Link from "next/link";
import { MapPin, QrCode, ShieldCheck } from "lucide-react";
import type { Artisan, CraftPiece } from "@/data/seedData";

interface PieceCardProps {
  piece: CraftPiece;
  artisan?: Artisan;
}

export function PieceCard({ piece, artisan }: PieceCardProps) {
  return (
    <article className="group rounded-2xl border border-sand bg-white overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col">
      <Link href={`/pieza/${piece.id}`} className="relative block aspect-[4/3] overflow-hidden bg-cream">
        <img
          src={piece.imageUrl}
          alt={piece.title}
          className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-paper/95 text-ink shadow-xs">
            {piece.category}
          </span>
          {!piece.isDemo && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-clay text-paper shadow-xs">
              Nuevo taller
            </span>
          )}
        </div>
        <div className="absolute bottom-3 right-3">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-sage text-paper shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5" />
            QR {piece.code}
          </span>
        </div>
      </Link>

      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <Link
            href={`/pieza/${piece.id}`}
            className="font-serif text-lg font-semibold text-ink group-hover:text-clay transition-colors leading-snug"
          >
            {piece.title}
          </Link>
        </div>

        {artisan && (
          <div className="mt-2 text-xs text-muted space-y-0.5">
            <p className="font-medium text-ink/90">{artisan.name}</p>
            <p className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-clay shrink-0" />
              {artisan.community}
            </p>
          </div>
        )}

        <p className="mt-3 text-sm text-muted line-clamp-2 leading-relaxed">
          {piece.story}
        </p>

        <div className="mt-auto pt-4 border-t border-sand/70 flex items-end justify-between gap-3">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-muted block">
              Precio directo
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold text-ink">
                S/ {piece.price.toFixed(0)}
              </span>
              {piece.estimatedIntermediaryPrice && (
                <span
                  className="text-xs text-muted line-through"
                  title="Referencia aproximada con intermediarios"
                >
                  S/ {piece.estimatedIntermediaryPrice}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <Link
              href={`/verificar/${encodeURIComponent(piece.code)}`}
              title="Ver certificado QR"
              className="p-2 rounded-lg border border-sand text-sage hover:bg-sage-soft transition-colors"
            >
              <QrCode className="w-4 h-4" />
            </Link>
            <Link
              href={`/pieza/${piece.id}`}
              className="px-3.5 py-2 rounded-lg bg-ink text-paper text-xs font-medium hover:bg-clay transition-colors"
            >
              Ver historia
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
