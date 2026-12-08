"use client";

import { useState } from "react";
import { Check, Copy, MessageCircle, ShieldCheck, Smartphone, Truck, X } from "lucide-react";
import type { Artisan, CraftPiece } from "@/data/seedData";
import { buildWhatsAppLink } from "@/lib/qrUtils";

interface DirectOrderModalProps {
  open: boolean;
  onClose: () => void;
  piece: CraftPiece;
  artisan?: Artisan;
}

export function DirectOrderModal({
  open,
  onClose,
  piece,
  artisan,
}: DirectOrderModalProps) {
  const [buyerName, setBuyerName] = useState("");
  const [buyerCity, setBuyerCity] = useState("Lima");
  const [shippingZone, setShippingZone] = useState<"ayacucho" | "lima" | "provincias">("lima");
  const [paymentMethod, setPaymentMethod] = useState<"Yape" | "Plin" | "Transferencia">("Yape");
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const SHIPPING_OPTIONS = {
    ayacucho: { label: "Ayacucho ciudad", cost: 8, eta: "Entrega mismo día o 24 h" },
    lima: { label: "Lima Metropolitana", cost: 18, eta: "2 a 3 días (Olva / Shalom)" },
    provincias: { label: "Otras regiones del Perú", cost: 24, eta: "3 a 4 días (Olva / Shalom)" },
  } as const;

  const selectedShipping = SHIPPING_OPTIONS[shippingZone];
  const estimatedTotal = piece.price + selectedShipping.cost;

  const yapeNumber = artisan?.yapeNumber || "966 100 101";
  const waUrl = buildWhatsAppLink(
    artisan?.whatsapp || "51966100101",
    piece.title,
    piece.code,
    piece.price,
    buyerName.trim(),
    `${buyerCity.trim() || selectedShipping.label} (envío ref. S/ ${selectedShipping.cost})`,
    paymentMethod
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(yapeNumber.replace(/\s+/g, ""));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="direct-order-title"
    >
      <div className="w-full max-w-lg rounded-2xl bg-paper border border-sand shadow-xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="px-6 py-4 bg-cream border-b border-sand flex items-center justify-between">
          <div>
            <h2 id="direct-order-title" className="font-serif text-xl font-semibold text-ink">
              Comprar directo al taller
            </h2>
            <p className="text-xs text-muted mt-0.5">
              Sin intermediarios. Coordinación rápida por WhatsApp y pago digital.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="p-1.5 rounded-lg text-muted hover:text-ink hover:bg-sand/50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 overflow-y-auto">
          <div className="flex gap-4 items-center p-3.5 rounded-xl bg-white border border-sand">
            <img
              src={piece.imageUrl}
              alt={piece.title}
              className="w-16 h-16 rounded-lg object-cover shrink-0"
            />
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-sm text-ink truncate">{piece.title}</p>
              <p className="text-xs text-muted">{artisan?.name || "Taller de Ayacucho"}</p>
              <p className="text-xs text-sage font-mono mt-0.5">{piece.code}</p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-lg font-bold text-ink">S/ {piece.price.toFixed(2)}</p>
              <p className="text-[11px] text-muted">Precio del artesano</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-ink mb-1">
                Tu nombre
              </label>
              <input
                type="text"
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                placeholder="Ej. Andrea Torres"
                className="w-full px-3 py-2 rounded-lg border border-sand bg-white text-sm text-ink focus:outline-none focus:border-clay"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink mb-1">
                Ciudad de envío
              </label>
              <input
                type="text"
                value={buyerCity}
                onChange={(e) => setBuyerCity(e.target.value)}
                placeholder="Ej. Lima, Cusco, Arequipa"
                className="w-full px-3 py-2 rounded-lg border border-sand bg-white text-sm text-ink focus:outline-none focus:border-clay"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink mb-2">
              Zona de envío desde Ayacucho (referencial con embalaje protegido)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {(Object.entries(SHIPPING_OPTIONS) as [
                "ayacucho" | "lima" | "provincias",
                (typeof SHIPPING_OPTIONS)[keyof typeof SHIPPING_OPTIONS],
              ][]).map(([key, opt]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setShippingZone(key);
                    if (key === "ayacucho") setBuyerCity("Ayacucho");
                    else if (key === "lima") setBuyerCity("Lima");
                  }}
                  className={`p-2.5 rounded-xl border text-left transition-colors ${
                    shippingZone === key
                      ? "border-clay bg-clay/10 text-ink"
                      : "border-sand bg-white text-muted hover:text-ink"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-semibold text-ink">{opt.label}</span>
                    <span className="text-xs font-bold text-clay">S/ {opt.cost}</span>
                  </div>
                  <p className="text-[11px] text-muted mt-0.5 leading-snug">{opt.eta}</p>
                </button>
              ))}
            </div>

            <div className="mt-2.5 rounded-xl bg-cream/70 border border-sand px-3.5 py-2.5 text-xs space-y-1">
              <div className="flex items-center justify-between text-muted">
                <span>Precio directo de la pieza</span>
                <span>S/ {piece.price.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-muted">
                <span className="inline-flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-clay" />
                  Envío estimado ({selectedShipping.label})
                </span>
                <span>S/ {selectedShipping.cost.toFixed(2)}</span>
              </div>
              <div className="pt-1 border-t border-sand flex items-center justify-between font-semibold text-ink">
                <span>Total estimado</span>
                <span>S/ {estimatedTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink mb-2">
              Medio de pago preferido
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(["Yape", "Plin", "Transferencia"] as const).map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => setPaymentMethod(method)}
                  className={`py-2 px-3 rounded-lg border text-sm font-medium transition-colors ${
                    paymentMethod === method
                      ? "border-clay bg-clay/10 text-clay"
                      : "border-sand bg-white text-muted hover:text-ink"
                  }`}
                >
                  {method}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-white border border-sand p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
                <Smartphone className="w-4 h-4 text-clay" />
                Número {paymentMethod} del taller
              </span>
              {artisan?.isDemo && (
                <span className="text-[11px] px-2 py-0.5 rounded bg-cream text-muted">
                  Dato de muestra
                </span>
              )}
            </div>
            <div className="flex items-center justify-between gap-2 bg-cream/60 px-3 py-2 rounded-lg">
              <span className="font-mono text-base font-semibold text-ink">
                {yapeNumber}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 text-xs font-medium text-clay hover:text-clay-dark"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? "Copiado" : "Copiar"}
              </button>
            </div>
            <p className="text-xs text-muted leading-relaxed">
              Primero confirma disponibilidad y costo de envío con el artesano por WhatsApp antes de enviar el pago. Tu pieza incluye su etiqueta física con el QR {piece.code}.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-sage bg-sage-soft/60 px-3 py-2.5 rounded-lg">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            El artesano fijó este precio directamente y recibe el valor de su obra sin intermediarios.
          </div>
        </div>

        <div className="px-6 py-4 bg-cream/70 border-t border-sand flex flex-col sm:flex-row gap-2.5 justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-sand bg-white text-sm font-medium text-ink hover:bg-cream"
          >
            Cancelar
          </button>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-sage text-paper text-sm font-semibold hover:opacity-95 transition-opacity"
          >
            <MessageCircle className="w-4 h-4" />
            Coordinar pedido por WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
