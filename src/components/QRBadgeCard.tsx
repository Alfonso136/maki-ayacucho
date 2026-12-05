"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import { Download, ExternalLink, Printer, ShieldCheck } from "lucide-react";
import type { Artisan, CraftPiece } from "@/data/seedData";
import { buildVerificationUrl } from "@/lib/qrUtils";

interface QRBadgeCardProps {
  piece: CraftPiece;
  artisan?: Artisan;
  compact?: boolean;
}

export function QRBadgeCard({ piece, artisan, compact = false }: QRBadgeCardProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [verifyUrl, setVerifyUrl] = useState<string>(`/verificar/${piece.code}`);

  useEffect(() => {
    const origin = typeof window !== "undefined" ? window.location.origin : "https://maki-ayacucho.vercel.app";
    const fullUrl = buildVerificationUrl(origin, piece, artisan);
    setVerifyUrl(fullUrl);

    QRCode.toDataURL(fullUrl, {
      width: 320,
      margin: 2,
      color: {
        dark: "#1f1c18",
        light: "#ffffff",
      },
    })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(""));
  }, [piece, artisan]);

  const handleDownload = () => {
    if (!qrDataUrl) return;
    const link = document.createElement("a");
    link.href = qrDataUrl;
    link.download = `QR-${piece.code}.png`;
    link.click();
  };

  const handlePrintTag = () => {
    window.print();
  };

  const relativeVerifyPath = verifyUrl.replace(/^https?:\/\/[^/]+/, "");

  return (
    <div className="rounded-2xl border border-sage/30 bg-sage-soft/50 p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sage">
            <ShieldCheck className="w-4 h-4" />
            Código QR de autenticidad
          </span>
          <p className="mt-1 text-sm text-ink font-medium">
            Cada pieza lleva esta etiqueta impresa con su origen verificable.
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-md bg-white border border-sage/20 font-mono text-xs font-semibold text-sage shrink-0">
          {piece.code}
        </span>
      </div>

      <div className={`mt-4 flex ${compact ? "flex-col sm:flex-row" : "flex-col sm:flex-row"} items-center gap-5`}>
        <div className="bg-white p-3 rounded-xl border border-sand shadow-2xs shrink-0">
          {qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt={`Código QR de verificación para ${piece.title}`}
              className="w-36 h-36 block"
            />
          ) : (
            <div className="w-36 h-36 bg-cream animate-pulse rounded-lg" />
          )}
        </div>

        <div className="flex-1 text-sm space-y-2.5 text-center sm:text-left">
          <p className="text-muted leading-relaxed">
            Al escanear este código con cualquier cámara de celular, el comprador abre el certificado digital con el nombre del artesano, su taller y la historia de la pieza.
          </p>
          <div className="flex flex-wrap justify-center sm:justify-start gap-2 pt-1 no-print">
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-sand text-xs font-medium text-ink hover:bg-cream transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Descargar PNG
            </button>
            <button
              type="button"
              onClick={handlePrintTag}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white border border-sand text-xs font-medium text-ink hover:bg-cream transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              Imprimir etiqueta
            </button>
            <Link
              href={relativeVerifyPath}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-sage text-paper text-xs font-medium hover:opacity-90 transition-opacity"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Ver certificado
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
