"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Handshake,
  PlusCircle,
  QrCode,
  Scale,
  Search,
  ShieldCheck,
  Sprout,
  Truck,
  Users,
} from "lucide-react";
import { CRAFT_CATEGORIES, type CraftCategory } from "@/data/seedData";
import { useMarketplace } from "@/context/MarketplaceContext";
import { PieceCard } from "@/components/PieceCard";

export default function HomePage() {
  const { pieces, artisans, getArtisanBySlug } = useMarketplace();
  const [selectedCategory, setSelectedCategory] = useState<CraftCategory | "Todas">("Todas");
  const [query, setQuery] = useState("");

  const filteredPieces = useMemo(() => {
    const q = query.trim().toLowerCase();
    return pieces.filter((piece) => {
      const matchesCat =
        selectedCategory === "Todas" || piece.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      const artisan = getArtisanBySlug(piece.artisanSlug);
      const haystack = [
        piece.title,
        piece.category,
        piece.code,
        piece.materials,
        piece.story,
        artisan?.name || "",
        artisan?.community || "",
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [pieces, selectedCategory, query, getArtisanBySlug]);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-sand">
        <div className="absolute inset-0">
          <img
            src="https://wrcsqslxegfcfjrioshg.supabase.co/storage/v1/object/public/piece-images/demo/hero_taller_ayacucho.jpg"
            alt="Taller artesanal tradicional en Ayacucho"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/92 to-paper/30" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sage-soft text-sage text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              Artesanía de Ayacucho con origen verificable por QR
            </span>

            <h1 className="mt-4 font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-ink leading-[1.1]">
              Del taller ayacuchano directo a tus manos
            </h1>

            <p className="mt-4 text-base sm:text-lg text-ink/80 leading-relaxed">
              Vendemos artesanía ayacuchana directo del taller al comprador, con la historia del artesano y un código QR que prueba que cada pieza es auténtica.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#catalogo"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-clay text-paper text-sm font-semibold hover:bg-clay-dark transition-colors shadow-xs"
              >
                Explorar catálogo
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/publicar"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/95 border border-sand text-ink text-sm font-semibold hover:bg-cream transition-colors"
              >
                <PlusCircle className="w-4 h-4 text-clay" />
                Soy artesano: publicar pieza
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Value strip */}
      <section className="border-b border-sand bg-cream/50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6 grid grid-cols-1 md:grid-cols-3 gap-5 text-sm">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-white border border-sand text-clay shrink-0">
              <Handshake className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-ink">Precio fijado por el artesano</p>
              <p className="text-muted text-xs mt-0.5 leading-relaxed">
                Sin intermediarios que absorban el margen. El pago por Yape o Plin va directo al taller.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-white border border-sand text-sage shrink-0">
              <QrCode className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-ink">QR de autenticidad por pieza</p>
              <p className="text-muted text-xs mt-0.5 leading-relaxed">
                Escanea la etiqueta de tu pieza para verificar al autor, su comunidad y el proceso manual.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-white border border-sand text-ochre shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-ink">Envíos a todo el país</p>
              <p className="text-muted text-xs mt-0.5 leading-relaxed">
                Coordinación sencilla vía WhatsApp con embalaje seguro para cerámica, piedra y retablos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog */}
      <section id="catalogo" className="mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-ink">
              Catálogo de piezas
            </h2>
            <p className="mt-1.5 text-sm text-muted">
              {filteredPieces.length} {filteredPieces.length === 1 ? "pieza disponible" : "piezas disponibles"} de {artisans.length} talleres ayacuchanos.
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar pieza, taller o código QR..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-sand bg-white text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:border-clay"
            />
          </div>
        </div>

        {/* Category pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("Todas")}
            className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors ${
              selectedCategory === "Todas"
                ? "bg-ink text-paper"
                : "bg-white border border-sand text-muted hover:text-ink hover:bg-cream"
            }`}
          >
            Todas ({pieces.length})
          </button>
          {CRAFT_CATEGORIES.map((category) => {
            const count = pieces.filter((p) => p.category === category).length;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-colors ${
                  selectedCategory === category
                    ? "bg-clay text-paper"
                    : "bg-white border border-sand text-muted hover:text-ink hover:bg-cream"
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>

        {filteredPieces.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPieces.map((piece) => (
              <PieceCard
                key={piece.id}
                piece={piece}
                artisan={getArtisanBySlug(piece.artisanSlug)}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-sand bg-white p-10 text-center">
            <p className="font-medium text-ink">
              No encontramos piezas con ese filtro.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("Todas");
                setQuery("");
              }}
              className="mt-3 text-sm font-semibold text-clay hover:underline"
            >
              Ver todo el catálogo
            </button>
          </div>
        )}
      </section>

      {/* Transparency & Sustainability */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-12 sm:pb-16">
        <div className="rounded-3xl border border-sand bg-cream/45 p-6 sm:p-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-clay">
              <Scale className="w-4 h-4" />
              Transparencia y sostenibilidad
            </span>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-ink">
              ¿A dónde va tu pago cuando compras directo al taller?
            </h2>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              En la venta con intermediarios, una parte importante del precio final se queda en la cadena de reventa. En Maki Ayacucho el artesano define su tarifa y recibe el valor real de su trabajo.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Visual comparison */}
            <div className="lg:col-span-5 rounded-2xl bg-white border border-sand p-5 sm:p-6 flex flex-col justify-between space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Ejemplo referencial por cada S/ 100 pagados
                </p>

                <div className="mt-4 space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-ink mb-1.5">
                      <span>Venta tradicional con intermediario</span>
                      <span className="text-muted">~S/ 45 al taller</span>
                    </div>
                    <div className="h-3 w-full rounded-full bg-sand/70 overflow-hidden flex">
                      <div className="h-full bg-muted/65 w-[45%]" />
                      <div className="h-full bg-sand w-[55%]" />
                    </div>
                    <p className="text-[11px] text-muted mt-1">
                      Hasta 55 % se diluye entre acopiadores, reventa y tiendas externas.
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold text-ink mb-1.5">
                      <span>Venta directa en Maki Ayacucho</span>
                      <span className="text-sage">~S/ 88 a S/ 90 al taller</span>
                    </div>
                    <div className="h-3 w-full rounded-full bg-sage-soft overflow-hidden flex">
                      <div className="h-full bg-sage w-[89%]" />
                      <div className="h-full bg-clay/70 w-[11%]" />
                    </div>
                    <p className="text-[11px] text-muted mt-1">
                      Durante el piloto el cobro va directo al taller; a futuro se proyecta una comisión justa de 10 % a 12 % para sostener la plataforma.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-sand text-xs text-muted">
                Valores referenciales basados en el diagnóstico de talleres en Quinua, Santa Ana y Huamanga.
              </div>
            </div>

            {/* 3 sustainability axes */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl bg-white border border-sand p-5 flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 rounded-xl bg-clay/10 text-clay flex items-center justify-center">
                    <Scale className="w-4.5 h-4.5" />
                  </div>
                  <h3 className="mt-3 font-serif text-lg font-semibold text-ink">
                    Sostenibilidad económica
                  </h3>
                  <p className="mt-1.5 text-xs text-muted leading-relaxed">
                    Comisión justa sobre venta concretada sin costos fijos de suscripción para el artesano, manteniendo infraestructura ligera y accesible.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-sand p-5 flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 rounded-xl bg-sage-soft text-sage flex items-center justify-center">
                    <Users className="w-4.5 h-4.5" />
                  </div>
                  <h3 className="mt-3 font-serif text-lg font-semibold text-ink">
                    Sostenibilidad social
                  </h3>
                  <p className="mt-1.5 text-xs text-muted leading-relaxed">
                    Mejor margen directo para familias artesanas y respaldo frente a imitaciones industriales mediante cada código QR de origen.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-sand p-5 flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 rounded-xl bg-amber-100/80 text-ochre flex items-center justify-center">
                    <Sprout className="w-4.5 h-4.5" />
                  </div>
                  <h3 className="mt-3 font-serif text-lg font-semibold text-ink">
                    Continuidad local
                  </h3>
                  <p className="mt-1.5 text-xs text-muted leading-relaxed">
                    Acompañamiento presencial para talleres con baja experiencia digital y articulación con la Incubadora de Empresas UNSCH y asociaciones locales.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How QR works & Pilot CTA */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-8">
        <div className="rounded-3xl bg-ink text-paper p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300">
              <QrCode className="w-4 h-4" />
              Prueba piloto con talleres de Ayacucho
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold leading-tight">
              ¿Tienes un taller artesanal? Publica 3 piezas y obtén tu etiqueta QR en minutos
            </h2>
            <p className="text-sm sm:text-base text-paper/80 leading-relaxed">
              No necesitas saber programación ni crear una tienda compleja. Registra tus datos, sube las fotos de tus piezas con su historia y descarga al instante el código QR de autenticidad para pegar en cada obra.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/publicar"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-clay text-paper text-sm font-semibold hover:bg-clay-dark transition-colors"
              >
                <PlusCircle className="w-4 h-4" />
                Publicar mi primera pieza
              </Link>
              <Link
                href="/verificar/MAKI-RET-001"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 text-paper text-sm font-medium hover:bg-white/20 transition-colors"
              >
                Ver certificado QR de ejemplo
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
            {[
              {
                step: "01",
                title: "Sube foto e historia",
                desc: "Nombre de la pieza, precio definido por ti y en qué taller fue elaborada.",
              },
              {
                step: "02",
                title: "Genera el QR único",
                desc: "La plataforma crea el código QR listo para imprimir y adjuntar a la obra.",
              },
              {
                step: "03",
                title: "Vende directo por WhatsApp",
                desc: "El comprador verifica el origen, te escribe y paga por Yape o Plin.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-white/8 border border-white/12 p-4 flex items-start gap-3.5"
              >
                <span className="font-mono text-xs font-bold text-amber-300 bg-white/10 px-2 py-1 rounded-md shrink-0">
                  {item.step}
                </span>
                <div>
                  <p className="font-semibold text-sm text-paper">{item.title}</p>
                  <p className="text-xs text-paper/75 mt-0.5 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
