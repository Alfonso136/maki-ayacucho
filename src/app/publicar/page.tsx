"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  Camera,
  CheckCircle2,
  Database,
  Loader2,
  PlusCircle,
  Sparkles,
} from "lucide-react";
import {
  CRAFT_CATEGORIES,
  type Artisan,
  type CraftCategory,
  type CraftPiece,
} from "@/data/seedData";
import { useMarketplace } from "@/context/MarketplaceContext";
import { generatePieceCode, slugify } from "@/lib/qrUtils";
import { QRBadgeCard } from "@/components/QRBadgeCard";

const DEFAULT_CATEGORY_IMAGES: Record<CraftCategory, string> = {
  Retablos: "https://wrcsqslxegfcfjrioshg.supabase.co/storage/v1/object/public/piece-images/demo/retablo_ayacuchano.jpg",
  Textiles: "https://wrcsqslxegfcfjrioshg.supabase.co/storage/v1/object/public/piece-images/demo/textil_santa_ana.jpg",
  Cerámica: "https://wrcsqslxegfcfjrioshg.supabase.co/storage/v1/object/public/piece-images/demo/ceramica_quinua.jpg",
  "Piedra de Huamanga": "https://wrcsqslxegfcfjrioshg.supabase.co/storage/v1/object/public/piece-images/demo/piedra_huamanga.jpg",
  "Tablas de Sarhua": "https://wrcsqslxegfcfjrioshg.supabase.co/storage/v1/object/public/piece-images/demo/tabla_sarhua.jpg",
};

function compressImage(file: File): Promise<{ blob: Blob; previewUrl: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 1080;
        let { width, height } = img;
        if (width > maxSide || height > maxSide) {
          if (width >= height) {
            height = Math.round((height * maxSide) / width);
            width = maxSide;
          } else {
            width = Math.round((width * maxSide) / height);
            height = maxSide;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("Canvas no disponible"));
        ctx.drawImage(img, 0, 0, width, height);
        const previewUrl = canvas.toDataURL("image/jpeg", 0.82);
        canvas.toBlob(
          (blob) => {
            if (!blob) return reject(new Error("No se pudo comprimir la foto"));
            resolve({ blob, previewUrl });
          },
          "image/jpeg",
          0.82
        );
      };
      img.onerror = () => reject(new Error("No se pudo leer la imagen"));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error("Error al leer el archivo"));
    reader.readAsDataURL(file);
  });
}

export default function PublishPiecePage() {
  const { publishArtisanAndPiece, customPiecesCount, dataSource } =
    useMarketplace();

  // Step 1: Artisan data
  const [artisanName, setArtisanName] = useState("");
  const [workshopName, setWorkshopName] = useState("");
  const [community, setCommunity] = useState("Barrio de Santa Ana, Huamanga");
  const [whatsapp, setWhatsapp] = useState("");
  const [yearsExperience, setYearsExperience] = useState("10");
  const [bio, setBio] = useState("");

  // Step 2: Piece data
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<CraftCategory>("Retablos");
  const [price, setPrice] = useState("180");
  const [dimensions, setDimensions] = useState("24 cm × 18 cm");
  const [materials, setMaterials] = useState("");
  const [elaborationDays, setElaborationDays] = useState("5");
  const [story, setStory] = useState("");
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string>("");
  const [photoBlob, setPhotoBlob] = useState<Blob | null>(null);
  const [photoError, setPhotoError] = useState<string>("");

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  // Published result
  const [createdResult, setCreatedResult] = useState<{
    artisan: Artisan;
    piece: CraftPiece;
  } | null>(null);

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhotoError("");
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const { blob, previewUrl } = await compressImage(file);
      setPhotoBlob(blob);
      setPhotoPreviewUrl(previewUrl);
    } catch {
      setPhotoError("No se pudo procesar la foto. Intenta con una imagen JPG o PNG.");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    if (!artisanName.trim() || !title.trim() || story.trim().length < 10) {
      setSubmitError("Completa el nombre del artesano, el nombre de la pieza y una historia de al menos 10 caracteres.");
      return;
    }

    setSubmitting(true);
    try {
      const cleanPhoneDigits = whatsapp.replace(/\D/g, "");
      const formattedWhatsapp = cleanPhoneDigits
        ? cleanPhoneDigits.startsWith("51")
          ? cleanPhoneDigits
          : `51${cleanPhoneDigits}`
        : "51966000000";
      const formattedYape =
        cleanPhoneDigits.length >= 9
          ? cleanPhoneDigits.slice(-9).replace(/(\d{3})(\d{3})(\d{3})/, "$1 $2 $3")
          : "Por coordinar";

      const artisanSlug =
        slugify(workshopName.trim() || artisanName.trim()) || `taller-${Date.now()}`;
      const code = generatePieceCode(category);
      const pieceId = `${slugify(title)}-${code.toLowerCase()}`;

      const artisan: Artisan = {
        slug: artisanSlug,
        name: artisanName.trim(),
        workshopName: workshopName.trim() || `Taller de ${artisanName.trim()}`,
        community: community.trim() || "Ayacucho, Perú",
        category,
        yearsExperience: Math.max(1, Number(yearsExperience) || 5),
        bio:
          bio.trim() ||
          `Taller artesanal de ${category.toLowerCase()} ubicado en ${
            community.trim() || "Ayacucho"
          }, dedicado a la elaboración manual de piezas originales.`,
        whatsapp: formattedWhatsapp,
        yapeNumber: formattedYape,
        isDemo: false,
      };

      const parsedPrice = Math.max(10, Number(price) || 100);

      const piece: CraftPiece = {
        id: pieceId,
        code,
        artisanSlug,
        title: title.trim(),
        category,
        price: parsedPrice,
        dimensions: dimensions.trim() || "Medida estándar de taller",
        materials: materials.trim() || "Materiales tradicionales locales",
        elaborationDays: Math.max(1, Number(elaborationDays) || 4),
        story: story.trim(),
        imageUrl: DEFAULT_CATEGORY_IMAGES[category],
        createdAt: new Date().toISOString().slice(0, 10),
        shippingNote:
          "Embalaje seguro desde Ayacucho. Envío a coordinar directamente con el taller vía WhatsApp.",
        isDemo: false,
      };

      const result = await publishArtisanAndPiece(artisan, piece, photoBlob);
      setCreatedResult(result);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Ocurrió un error al publicar la pieza. Inténtalo nuevamente."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handlePublishAnother = () => {
    setCreatedResult(null);
    setTitle("");
    setStory("");
    setMaterials("");
    setPhotoPreviewUrl("");
    setPhotoBlob(null);
    setSubmitError("");
  };

  const progressTowardsTestCard = Math.min(3, customPiecesCount);

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-8 sm:py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-sand">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-clay">
            <Sparkles className="w-3.5 h-3.5" />
            Prueba piloto para artesanos (Test Card)
          </span>
          <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-ink">
            Publica tu pieza en 2 minutos
          </h1>
          <p className="mt-1.5 text-sm text-muted max-w-xl">
            Completa los datos de tu taller y de tu obra. Al guardar, tu pieza queda registrada en la nube y genera su código QR de autenticidad visible desde cualquier celular.
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-sand px-4 py-3 text-xs shrink-0 space-y-1.5">
          <p className="font-semibold text-ink">
            Piezas registradas por talleres: {customPiecesCount} (meta inicial: {progressTowardsTestCard} / 3)
          </p>
          <div className="w-48 h-2 rounded-full bg-cream overflow-hidden">
            <div
              className="h-full bg-sage transition-all"
              style={{ width: `${(progressTowardsTestCard / 3) * 100}%` }}
            />
          </div>
          <p className="inline-flex items-center gap-1 text-[11px] text-sage font-medium">
            <Database className="w-3.5 h-3.5" />
            {dataSource === "supabase"
              ? "Conectado a base de datos Supabase"
              : "Modo local"}
          </p>
        </div>
      </div>

      {createdResult ? (
        <div className="mt-8 space-y-6">
          <div className="rounded-3xl border border-sage/40 bg-white p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-sage-soft text-sage flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-semibold text-ink">
                  ¡Pieza publicada y guardada en la nube!
                </h2>
                <p className="text-sm text-muted mt-1">
                  <strong>{createdResult.piece.title}</strong> ya es visible para cualquier visitante en Maki Ayacucho bajo el taller{" "}
                  <strong>{createdResult.artisan.workshopName}</strong>.
                </p>
              </div>
            </div>

            <QRBadgeCard
              piece={createdResult.piece}
              artisan={createdResult.artisan}
            />

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={handlePublishAnother}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-clay text-paper text-sm font-semibold hover:bg-clay-dark"
              >
                <PlusCircle className="w-4 h-4" />
                Publicar otra pieza del mismo taller
              </button>
              <Link
                href={`/pieza/${createdResult.piece.id}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-sand bg-white text-sm font-semibold text-ink hover:bg-cream"
              >
                Ver ficha en el catálogo
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={`/artesanos/${createdResult.artisan.slug}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-sand bg-white text-sm font-medium text-muted hover:text-ink"
              >
                Ver tienda del taller
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-8 space-y-8">
          {submitError && (
            <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{submitError}</span>
            </div>
          )}

          {/* Block 1: Artisan */}
          <section className="rounded-3xl border border-sand bg-white p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-clay text-paper text-xs font-bold flex items-center justify-center">
                1
              </span>
              <h2 className="font-serif text-xl font-semibold text-ink">
                Datos del artesano y taller
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-ink mb-1">
                  Nombre del artesano *
                </label>
                <input
                  type="text"
                  required
                  value={artisanName}
                  onChange={(e) => setArtisanName(e.target.value)}
                  placeholder="Ej. Teodoro Sulca"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sand bg-paper text-sm text-ink focus:outline-none focus:border-clay"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink mb-1">
                  Nombre del taller
                </label>
                <input
                  type="text"
                  value={workshopName}
                  onChange={(e) => setWorkshopName(e.target.value)}
                  placeholder="Ej. Taller Retablos Sulca"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sand bg-paper text-sm text-ink focus:outline-none focus:border-clay"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink mb-1">
                  Barrio o comunidad
                </label>
                <input
                  type="text"
                  value={community}
                  onChange={(e) => setCommunity(e.target.value)}
                  placeholder="Ej. Quinua / Santa Ana / Sarhua"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sand bg-paper text-sm text-ink focus:outline-none focus:border-clay"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">
                    WhatsApp / Yape
                  </label>
                  <input
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="966 123 456"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-sand bg-paper text-sm text-ink focus:outline-none focus:border-clay"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">
                    Años de oficio
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={80}
                    value={yearsExperience}
                    onChange={(e) => setYearsExperience(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-sand bg-paper text-sm text-ink focus:outline-none focus:border-clay"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink mb-1">
                Breve historia del taller (opcional)
              </label>
              <textarea
                rows={2}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="¿Cómo aprendió el oficio o qué distingue el trabajo de su familia?"
                className="w-full px-3.5 py-2.5 rounded-xl border border-sand bg-paper text-sm text-ink focus:outline-none focus:border-clay"
              />
            </div>
          </section>

          {/* Block 2: Piece */}
          <section className="rounded-3xl border border-sand bg-white p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-full bg-clay text-paper text-xs font-bold flex items-center justify-center">
                2
              </span>
              <h2 className="font-serif text-xl font-semibold text-ink">
                Foto, historia y precio de la pieza
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-ink mb-1">
                  Nombre de la pieza *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ej. Retablo de la Danza de las Tijeras"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sand bg-paper text-sm text-ink focus:outline-none focus:border-clay"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink mb-1">
                  Línea artesanal
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as CraftCategory)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sand bg-paper text-sm text-ink focus:outline-none focus:border-clay"
                >
                  {CRAFT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink mb-1">
                  Precio fijado por el artesano (S/) *
                </label>
                <input
                  type="number"
                  required
                  min={10}
                  step="1"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sand bg-paper text-sm text-ink focus:outline-none focus:border-clay"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink mb-1">
                  Materiales principales
                </label>
                <input
                  type="text"
                  value={materials}
                  onChange={(e) => setMaterials(e.target.value)}
                  placeholder="Ej. Lana de ovino y tinte de cochinilla"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-sand bg-paper text-sm text-ink focus:outline-none focus:border-clay"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">
                    Dimensiones
                  </label>
                  <input
                    type="text"
                    value={dimensions}
                    onChange={(e) => setDimensions(e.target.value)}
                    placeholder="25 × 18 cm"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-sand bg-paper text-sm text-ink focus:outline-none focus:border-clay"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink mb-1">
                    Días de trabajo
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={elaborationDays}
                    onChange={(e) => setElaborationDays(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-sand bg-paper text-sm text-ink focus:outline-none focus:border-clay"
                  />
                </div>
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <label className="block text-xs font-semibold text-ink">
                  Historia de esta pieza (aparecerá al escanear el QR) *
                </label>
                <span className="text-[11px] text-muted">
                  Plantillas rápidas (1 clic):
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {[
                  {
                    label: "Herencia familiar",
                    text: `Pieza elaborada a mano en ${community || "Ayacucho"} siguiendo la técnica tradicional aprendida en familia. Cada detalle refleja el trabajo paciente del taller.`,
                  },
                  {
                    label: "Significado cultural",
                    text: `Esta obra representa las costumbres y fiestas tradicionales de Ayacucho, moldeada y pintada artesanalmente con pigmentos y materiales de la región.`,
                  },
                  {
                    label: "Proceso manual",
                    text: `Trabajada íntegramente a mano durante ${elaborationDays || "5"} días en nuestro taller local, sin moldes industriales ni producción en serie.`,
                  },
                ].map((tpl) => (
                  <button
                    key={tpl.label}
                    type="button"
                    onClick={() => setStory(tpl.text)}
                    className="px-2.5 py-1 rounded-full border border-sand bg-cream/60 text-[11px] font-medium text-ink hover:border-clay hover:text-clay transition-colors"
                  >
                    + {tpl.label}
                  </button>
                ))}
              </div>
              <textarea
                rows={3}
                required
                minLength={10}
                value={story}
                onChange={(e) => setStory(e.target.value)}
                placeholder="Cuéntale al comprador qué representa esta pieza y cómo fue elaborada en el taller."
                className="w-full px-3.5 py-2.5 rounded-xl border border-sand bg-paper text-sm text-ink focus:outline-none focus:border-clay"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink mb-2">
                Foto de la pieza (se sube a Supabase Storage; si no eliges una, se usa la imagen referencial del oficio)
              </label>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-sand bg-cream/60 text-sm font-medium text-ink hover:bg-cream cursor-pointer">
                  <Camera className="w-4 h-4 text-clay" />
                  Seleccionar o tomar foto
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    className="hidden"
                  />
                </label>

                <div className="flex items-center gap-3">
                  <img
                    src={photoPreviewUrl || DEFAULT_CATEGORY_IMAGES[category]}
                    alt="Vista previa"
                    className="w-16 h-12 rounded-lg object-cover border border-sand"
                  />
                  <span className="text-xs text-muted">
                    {photoPreviewUrl
                      ? "Foto lista para subir a Supabase"
                      : `Vista previa referencial (${category})`}
                  </span>
                </div>
              </div>
              {photoError && (
                <p className="text-xs text-red-700 mt-1.5">{photoError}</p>
              )}
            </div>
          </section>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted">
              Al guardar, la pieza queda publicada en Supabase y su QR funciona desde cualquier teléfono.
            </p>
            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-clay text-paper text-sm font-semibold hover:bg-clay-dark disabled:opacity-60 transition-colors shadow-xs shrink-0"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Guardando en Supabase...
                </>
              ) : (
                <>
                  Publicar pieza y generar QR
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
