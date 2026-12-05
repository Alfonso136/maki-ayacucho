import type { Artisan, CraftPiece } from "@/data/seedData";

/**
 * Builds the clean permanent verification URL encoded inside each piece's QR code.
 * Because all pieces are stored in Supabase PostgreSQL, scanning /verificar/<CODE>
 * from any smartphone loads the live certificate and uploaded photo directly.
 */
export function buildVerificationUrl(
  origin: string,
  piece: CraftPiece,
  _artisan?: Artisan
): string {
  return `${origin.replace(/\/$/, "")}/verificar/${encodeURIComponent(piece.code)}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

export function generatePieceCode(category: string): string {
  const prefixMap: Record<string, string> = {
    Retablos: "RET",
    Textiles: "TEX",
    Cerámica: "CER",
    "Piedra de Huamanga": "PHU",
    "Tablas de Sarhua": "SAR",
  };
  const prefix = prefixMap[category] || "ART";
  const num = Math.floor(100 + Math.random() * 900);
  return `MAKI-${prefix}-${num}`;
}

export function buildWhatsAppLink(
  whatsappDigits: string,
  pieceTitle: string,
  pieceCode: string,
  price: number,
  buyerName: string,
  buyerCity: string,
  paymentMethod: string
): string {
  const cleanPhone = whatsappDigits.replace(/\D/g, "") || "51966100101";
  const lines = [
    `Hola, vi su pieza en Maki Ayacucho y deseo comprarla directamente:`,
    `- Pieza: ${pieceTitle} (Código ${pieceCode})`,
    `- Precio directo: S/ ${price.toFixed(2)}`,
    buyerName ? `- Mi nombre: ${buyerName}` : "",
    buyerCity ? `- Ciudad de envío: ${buyerCity}` : "",
    `- Medio de pago preferido: ${paymentMethod}`,
    `¿Está disponible para coordinar el pago y el envío?`,
  ].filter(Boolean);

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(lines.join("\n"))}`;
}
