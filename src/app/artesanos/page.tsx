"use client";

import Link from "next/link";
import { ArrowRight, Award, MapPin, PlusCircle } from "lucide-react";
import { useMarketplace } from "@/context/MarketplaceContext";

export default function ArtisansDirectoryPage() {
  const { artisans, getPiecesByArtisan } = useMarketplace();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-14">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-sand">
        <div className="max-w-2xl">
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-ink">
            Talleres y artesanos de Ayacucho
          </h1>
          <p className="mt-2 text-sm sm:text-base text-muted leading-relaxed">
            Cada artesano tiene su propio espacio en Maki Ayacucho con su historia, su comunidad y sus piezas verificadas con código QR.
          </p>
        </div>
        <Link
          href="/publicar"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-clay text-paper text-sm font-semibold hover:bg-clay-dark shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          Registrar mi taller
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {artisans.map((artisan) => {
          const artisanPieces = getPiecesByArtisan(artisan.slug);
          const cover = artisanPieces[0]?.imageUrl || "https://wrcsqslxegfcfjrioshg.supabase.co/storage/v1/object/public/piece-images/demo/hero_taller_ayacucho.jpg";

          return (
            <article
              key={artisan.slug}
              className="rounded-2xl border border-sand bg-white overflow-hidden shadow-2xs hover:shadow-md transition-shadow flex flex-col sm:flex-row"
            >
              <Link
                href={`/artesanos/${artisan.slug}`}
                className="sm:w-48 aspect-[4/3] sm:aspect-auto bg-cream shrink-0 block overflow-hidden"
              >
                <img
                  src={cover}
                  alt={artisan.workshopName}
                  className="w-full h-full object-cover"
                />
              </Link>

              <div className="p-5 flex-1 flex flex-col">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cream text-ink">
                    {artisan.category}
                  </span>
                  {artisan.isDemo ? (
                    <span className="text-[11px] text-muted">Taller de muestra</span>
                  ) : (
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-sage-soft text-sage">
                      Registrado en piloto
                    </span>
                  )}
                </div>

                <Link
                  href={`/artesanos/${artisan.slug}`}
                  className="mt-2 font-serif text-xl font-semibold text-ink hover:text-clay transition-colors"
                >
                  {artisan.name}
                </Link>
                <p className="text-xs font-medium text-clay">{artisan.workshopName}</p>

                <div className="mt-2 flex flex-wrap gap-3 text-xs text-muted">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {artisan.community}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Award className="w-3.5 h-3.5" />
                    {artisan.yearsExperience} años
                  </span>
                </div>

                <p className="mt-3 text-sm text-muted line-clamp-2 leading-relaxed">
                  {artisan.bio}
                </p>

                <div className="mt-auto pt-4 flex items-center justify-between text-xs">
                  <span className="font-medium text-ink">
                    {artisanPieces.length} {artisanPieces.length === 1 ? "pieza" : "piezas"} en catálogo
                  </span>
                  <Link
                    href={`/artesanos/${artisan.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-clay hover:text-clay-dark"
                  >
                    Visitar tienda
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
