"use client";

import { use, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  MessageCircle,
  Ruler,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { useMarketplace } from "@/context/MarketplaceContext";
import { QRBadgeCard } from "@/components/QRBadgeCard";
import { DirectOrderModal } from "@/components/DirectOrderModal";

export default function PieceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { getPieceById, getArtisanBySlug, hydrated } = useMarketplace();
  const [orderOpen, setOrderOpen] = useState(false);

  const piece = getPieceById(id);
  const artisan = piece ? getArtisanBySlug(piece.artisanSlug) : undefined;

  if (!hydrated && !piece) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-16 text-center text-muted">
        Cargando pieza...
      </div>
    );
  }

  if (!piece) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl font-semibold text-ink">
          Pieza no encontrada
        </h1>
        <p className="text-sm text-muted">
          No encontramos una pieza con ese identificador en el catálogo de Maki Ayacucho.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-clay text-paper text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al catálogo
        </Link>
      </div>
    );
  }

  const savings =
    piece.estimatedIntermediaryPrice && piece.estimatedIntermediaryPrice > piece.price
      ? piece.estimatedIntermediaryPrice - piece.price
      : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12">
      <div className="no-print mb-6 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al catálogo
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Left: Photo + QR Card */}
        <div className="lg:col-span-6 space-y-6">
          <div className="rounded-3xl overflow-hidden border border-sand bg-white shadow-xs">
            <img
              src={piece.imageUrl}
              alt={piece.title}
              className="w-full aspect-[4/3] object-cover"
            />
          </div>

          <QRBadgeCard piece={piece} artisan={artisan} />
        </div>

        {/* Right: Info, Story, Artisan, Buy CTA */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-cream text-ink">
                {piece.category}
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-sage-soft text-sage">
                <ShieldCheck className="w-3.5 h-3.5" />
                Origen verificado: {piece.code}
              </span>
              {piece.isDemo && (
                <span className="px-2.5 py-1 rounded-full text-[11px] bg-amber-50 text-amber-800 border border-amber-200">
                  Pieza de muestra
                </span>
              )}
            </div>

            <h1 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-ink leading-tight">
              {piece.title}
            </h1>

            <div className="mt-4 p-4 rounded-2xl bg-white border border-sand flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs text-muted block">
                  Precio directo fijado por el artesano
                </span>
                <div className="flex items-baseline gap-2.5 mt-0.5">
                  <span className="text-3xl font-bold text-ink">
                    S/ {piece.price.toFixed(2)}
                  </span>
                  {piece.estimatedIntermediaryPrice && (
                    <span className="text-sm text-muted line-through">
                      S/ {piece.estimatedIntermediaryPrice.toFixed(0)} en tienda intermediaria
                    </span>
                  )}
                </div>
                {savings > 0 && (
                  <p className="text-xs text-sage font-medium mt-1">
                    Ahorras aprox. S/ {savings} y el artesano conserva el valor directo de su obra.
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => setOrderOpen(true)}
                className="no-print w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-clay text-paper text-sm font-semibold hover:bg-clay-dark transition-colors shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                Comprar directo (WhatsApp / Yape)
              </button>
            </div>
          </div>

          {/* Story */}
          <div className="rounded-2xl bg-white border border-sand p-5 space-y-2.5">
            <h2 className="font-serif text-xl font-semibold text-ink">
              Historia de esta pieza
            </h2>
            <p className="text-sm sm:text-base text-ink/85 leading-relaxed">
              {piece.story}
            </p>
          </div>

          {/* Technical specs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-cream/60 border border-sand p-3.5 flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-clay mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-muted">Materiales</p>
                <p className="font-medium text-ink">{piece.materials}</p>
              </div>
            </div>
            <div className="rounded-xl bg-cream/60 border border-sand p-3.5 flex items-start gap-2.5">
              <Ruler className="w-4 h-4 text-clay mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-muted">Dimensiones</p>
                <p className="font-medium text-ink">{piece.dimensions}</p>
              </div>
            </div>
            <div className="rounded-xl bg-cream/60 border border-sand p-3.5 flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-clay mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-muted">Tiempo de elaboración</p>
                <p className="font-medium text-ink">
                  {piece.elaborationDays} días de trabajo manual
                </p>
              </div>
            </div>
            <div className="rounded-xl bg-cream/60 border border-sand p-3.5 flex items-start gap-2.5">
              <Calendar className="w-4 h-4 text-clay mt-0.5 shrink-0" />
              <div>
                <p className="text-xs text-muted">Fecha de registro</p>
                <p className="font-medium text-ink">{piece.createdAt}</p>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-cream/40 border border-sand p-4 flex items-start gap-3 text-sm">
            <Truck className="w-5 h-5 text-ochre shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-ink">Embalaje y envío</p>
              <p className="text-muted text-xs mt-0.5 leading-relaxed">
                {piece.shippingNote}
              </p>
            </div>
          </div>

          {/* Artisan Profile Card */}
          {artisan && (
            <div className="rounded-2xl border border-sand bg-white p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs uppercase tracking-wider text-muted font-semibold">
                    Elaborado por
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-ink mt-0.5">
                    {artisan.name}
                  </h3>
                  <p className="text-sm font-medium text-clay">
                    {artisan.workshopName}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted">
                    <MapPin className="w-3.5 h-3.5" />
                    {artisan.community} · {artisan.yearsExperience} años de oficio
                  </p>
                </div>
                <Link
                  href={`/artesanos/${artisan.slug}`}
                  className="no-print px-3.5 py-2 rounded-lg border border-sand text-xs font-semibold text-ink hover:bg-cream shrink-0"
                >
                  Ver taller
                </Link>
              </div>
              <p className="mt-3 text-sm text-muted leading-relaxed">
                {artisan.bio}
              </p>
            </div>
          )}
        </div>
      </div>

      <DirectOrderModal
        open={orderOpen}
        onClose={() => setOrderOpen(false)}
        piece={piece}
        artisan={artisan}
      />
    </div>
  );
}
