"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft, Award, MapPin, MessageCircle, Smartphone } from "lucide-react";
import { useMarketplace } from "@/context/MarketplaceContext";
import { PieceCard } from "@/components/PieceCard";

export default function ArtisanProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { getArtisanBySlug, getPiecesByArtisan } = useMarketplace();

  const artisan = getArtisanBySlug(slug);
  const pieces = artisan ? getPiecesByArtisan(artisan.slug) : [];

  if (!artisan) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl font-semibold text-ink">
          Taller no encontrado
        </h1>
        <Link
          href="/artesanos"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-clay text-paper text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Ver todos los artesanos
        </Link>
      </div>
    );
  }

  const waDirect = `https://wa.me/${artisan.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hola ${artisan.name}, vi su tienda en Maki Ayacucho y me gustaría consultar por sus piezas artesanales.`
  )}`;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12">
      <Link
        href="/artesanos"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Todos los artesanos
      </Link>

      <section className="rounded-3xl border border-sand bg-white p-6 sm:p-10 shadow-2xs">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-cream text-ink">
                {artisan.category}
              </span>
              {artisan.isDemo && (
                <span className="px-2.5 py-1 rounded-full text-xs bg-amber-50 text-amber-800 border border-amber-200">
                  Perfil de muestra
                </span>
              )}
            </div>
            <h1 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-ink">
              {artisan.name}
            </h1>
            <p className="text-base font-medium text-clay mt-1">
              {artisan.workshopName}
            </p>
            <div className="mt-3 flex flex-wrap gap-4 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-clay" />
                {artisan.community}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Award className="w-4 h-4 text-ochre" />
                {artisan.yearsExperience} años de trayectoria
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Smartphone className="w-4 h-4 text-sage" />
                Yape / Plin: {artisan.yapeNumber}
              </span>
            </div>
            <p className="mt-4 text-sm sm:text-base text-ink/85 leading-relaxed">
              {artisan.bio}
            </p>
          </div>

          <div className="flex flex-col gap-2.5 shrink-0">
            <a
              href={waDirect}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-sage text-paper text-sm font-semibold hover:opacity-95"
            >
              <MessageCircle className="w-4 h-4" />
              Escribir al taller por WhatsApp
            </a>
            <Link
              href="/publicar"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl border border-sand text-sm font-medium text-ink hover:bg-cream"
            >
              Publicar otra pieza
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-2xl font-semibold text-ink">
          Piezas disponibles de este taller ({pieces.length})
        </h2>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {pieces.map((piece) => (
            <PieceCard key={piece.id} piece={piece} artisan={artisan} />
          ))}
        </div>
      </section>
    </div>
  );
}
