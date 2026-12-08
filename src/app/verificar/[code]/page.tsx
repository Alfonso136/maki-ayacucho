"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  HelpCircle,
  MapPin,
  Printer,
  ShieldCheck,
  Store,
  ThumbsUp,
} from "lucide-react";
import { useMarketplace } from "@/context/MarketplaceContext";
import type { Artisan, CraftCategory, CraftPiece } from "@/data/seedData";
import { type DbArtisanRow, type DbPieceRow, getSupabaseClient } from "@/lib/supabase";

export default function VerifyCodePage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = use(params);
  const { getPieceByCode, getArtisanBySlug, hydrated } = useMarketplace();
  const decodedCode = decodeURIComponent(code).trim();

  const ctxPiece = getPieceByCode(decodedCode);
  const ctxArtisan = ctxPiece ? getArtisanBySlug(ctxPiece.artisanSlug) : undefined;

  const [fetchedPiece, setFetchedPiece] = useState<CraftPiece | null>(null);
  const [fetchedArtisan, setFetchedArtisan] = useState<Artisan | null>(null);
  const [checkingRemote, setCheckingRemote] = useState<boolean>(false);
  const [trustVote, setTrustVote] = useState<"yes" | "more" | null>(null);

  useEffect(() => {
    if (ctxPiece) return;
    const supabase = getSupabaseClient();
    if (!supabase) return;

    let cancelled = false;
    setCheckingRemote(true);

    (async () => {
      try {
        const { data: pieceRow } = await supabase
          .from("pieces")
          .select("*")
          .ilike("code", decodedCode)
          .maybeSingle();

        if (!cancelled && pieceRow) {
          const row = pieceRow as DbPieceRow;
          const mappedPiece: CraftPiece = {
            id: row.id,
            code: row.code,
            artisanSlug: row.artisan_slug,
            title: row.title,
            category: row.category as CraftCategory,
            price: Number(row.price),
            estimatedIntermediaryPrice:
              row.estimated_intermediary_price !== null
                ? Number(row.estimated_intermediary_price)
                : undefined,
            dimensions: row.dimensions,
            materials: row.materials,
            elaborationDays: row.elaboration_days,
            story: row.story,
            imageUrl: row.image_url,
            createdAt: row.created_at.slice(0, 10),
            shippingNote: row.shipping_note,
            isDemo: row.is_demo,
          };
          setFetchedPiece(mappedPiece);

          const { data: artisanRow } = await supabase
            .from("artisans")
            .select("*")
            .eq("slug", row.artisan_slug)
            .maybeSingle();

          if (!cancelled && artisanRow) {
            const a = artisanRow as DbArtisanRow;
            setFetchedArtisan({
              slug: a.slug,
              name: a.name,
              workshopName: a.workshop_name,
              community: a.community,
              category: a.category as CraftCategory,
              yearsExperience: a.years_experience,
              bio: a.bio,
              whatsapp: a.whatsapp,
              yapeNumber: a.yape_number,
              isDemo: a.is_demo,
            });
          }
        }
      } finally {
        if (!cancelled) setCheckingRemote(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [ctxPiece, decodedCode]);

  const piece = ctxPiece || fetchedPiece;
  const artisan = ctxArtisan || fetchedArtisan;

  if ((!hydrated || checkingRemote) && !piece) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center text-muted">
        Verificando certificado de autenticidad en Maki Ayacucho...
      </div>
    );
  }

  if (!piece) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16">
        <div className="rounded-3xl border border-amber-300 bg-amber-50/70 p-8 text-center space-y-4">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center">
            <AlertTriangle className="w-7 h-7" />
          </div>
          <h1 className="font-serif text-2xl font-semibold text-ink">
            Código no encontrado: {decodedCode}
          </h1>
          <p className="text-sm text-muted leading-relaxed">
            No hallamos una pieza registrada con ese código en Maki Ayacucho. Verifica que el código esté escrito correctamente o escanea nuevamente la etiqueta física de la obra.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              href="/verificar"
              className="px-4 py-2.5 rounded-xl bg-ink text-paper text-sm font-medium"
            >
              Intentar otro código
            </Link>
            <Link
              href="/"
              className="px-4 py-2.5 rounded-xl border border-sand bg-white text-sm font-medium text-ink"
            >
              Ir al catálogo
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-8 sm:py-12">
      <div className="no-print mb-6 flex items-center justify-between gap-4">
        <Link
          href="/verificar"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al verificador
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-sand bg-white text-xs font-semibold text-ink hover:bg-cream"
        >
          <Printer className="w-3.5 h-3.5" />
          Imprimir certificado
        </button>
      </div>

      <article className="rounded-3xl border-2 border-sage/40 bg-white shadow-sm overflow-hidden">
        <div className="bg-sage text-paper px-6 sm:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider font-semibold text-emerald-100">
                Certificado digital de origen
              </p>
              <h1 className="font-serif text-2xl font-semibold">
                Pieza auténtica de Ayacucho
              </h1>
            </div>
          </div>

          <div className="bg-white/15 px-3.5 py-2 rounded-xl text-left sm:text-right">
            <span className="text-[11px] uppercase tracking-wider block text-emerald-100">
              Código verificado
            </span>
            <span className="font-mono text-base font-bold">{piece.code}</span>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <img
              src={piece.imageUrl}
              alt={piece.title}
              className="w-full sm:w-44 aspect-[4/3] rounded-2xl object-cover border border-sand shrink-0"
            />
            <div className="space-y-2 flex-1">
              <div className="flex flex-wrap gap-2">
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-cream text-ink">
                  {piece.category}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-sage-soft text-sage">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Registro válido
                </span>
                {piece.isDemo && (
                  <span className="px-2.5 py-1 rounded-full text-xs bg-amber-50 text-amber-800 border border-amber-200">
                    Muestra piloto
                  </span>
                )}
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink">
                {piece.title}
              </h2>

              <div className="pt-1 space-y-1 text-sm text-muted">
                <p className="inline-flex items-center gap-1.5 text-ink font-medium">
                  <Store className="w-4 h-4 text-clay" />
                  {artisan ? `${artisan.name} · ${artisan.workshopName}` : "Taller registrado en Maki Ayacucho"}
                </p>
                {artisan && (
                  <p className="inline-flex items-center gap-1.5 block">
                    <MapPin className="w-4 h-4 text-clay" />
                    {artisan.community}
                  </p>
                )}
                <p className="inline-flex items-center gap-1.5 block">
                  <Calendar className="w-4 h-4 text-clay" />
                  Registrada el {piece.createdAt} · Precio directo: S/ {piece.price.toFixed(0)}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-paper border border-sand p-5">
            <h3 className="font-serif text-lg font-semibold text-ink">
              Historia detrás de la obra
            </h3>
            <p className="mt-2 text-sm sm:text-base text-ink/85 leading-relaxed">
              {piece.story}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div className="p-3.5 rounded-xl bg-cream/50 border border-sand">
              <p className="text-xs text-muted">Materiales empleados</p>
              <p className="font-medium text-ink mt-0.5">{piece.materials}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-cream/50 border border-sand">
              <p className="text-xs text-muted">Dimensiones y dedicación</p>
              <p className="font-medium text-ink mt-0.5">
                {piece.dimensions} ({piece.elaborationDays} días a mano)
              </p>
            </div>
          </div>

          <div className="no-print rounded-2xl bg-cream/60 border border-sand p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-ink">
                ¿Este certificado QR te da confianza para comprar directo al taller?
              </p>
              <p className="text-xs text-muted mt-0.5">
                Tu respuesta nos ayuda a mejorar la trazabilidad artesanal en Maki Ayacucho.
              </p>
            </div>
            {trustVote ? (
              <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-sage-soft text-sage text-xs font-semibold shrink-0">
                <CheckCircle2 className="w-4 h-4" />
                {trustVote === "yes"
                  ? "Gracias por confirmar tu confianza"
                  : "Gracias, tomaremos en cuenta tu comentario"}
              </div>
            ) : (
              <div className="flex flex-wrap gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setTrustVote("yes")}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sage text-paper text-xs font-semibold hover:opacity-95 transition-opacity"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  Sí, me da confianza
                </button>
                <button
                  type="button"
                  onClick={() => setTrustVote("more")}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-sand bg-white text-xs font-semibold text-ink hover:bg-cream transition-colors"
                >
                  <HelpCircle className="w-3.5 h-3.5 text-clay" />
                  Quisiera más detalle
                </button>
              </div>
            )}
          </div>

          <div className="no-print pt-3 border-t border-sand flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-muted">
              Emitido por Maki Ayacucho · Venta directa sin intermediarios.
            </p>
            <div className="flex flex-wrap gap-2">
              <Link
                href={`/pieza/${piece.id}`}
                className="px-4 py-2 rounded-xl bg-clay text-paper text-xs font-semibold hover:bg-clay-dark"
              >
                Ver ficha de compra
              </Link>
              {artisan && (
                <Link
                  href={`/artesanos/${artisan.slug}`}
                  className="px-4 py-2 rounded-xl border border-sand bg-white text-xs font-semibold text-ink hover:bg-cream"
                >
                  Conocer al taller
                </Link>
              )}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
