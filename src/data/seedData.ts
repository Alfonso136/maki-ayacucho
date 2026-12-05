export type CraftCategory =
  | "Retablos"
  | "Textiles"
  | "Cerámica"
  | "Piedra de Huamanga"
  | "Tablas de Sarhua";

export interface Artisan {
  slug: string;
  name: string;
  workshopName: string;
  community: string;
  category: CraftCategory;
  yearsExperience: number;
  bio: string;
  whatsapp: string; // digits only with country code e.g. 51966000001
  yapeNumber: string;
  isDemo: boolean;
}

export interface CraftPiece {
  id: string;
  code: string; // e.g., MAKI-RET-001
  artisanSlug: string;
  title: string;
  category: CraftCategory;
  price: number; // PEN (S/)
  estimatedIntermediaryPrice?: number; // Referencia aproximada en tienda intermediaria
  dimensions: string;
  materials: string;
  elaborationDays: number;
  story: string;
  imageUrl: string;
  createdAt: string;
  shippingNote: string;
  isDemo: boolean;
}

export const CRAFT_CATEGORIES: CraftCategory[] = [
  "Retablos",
  "Textiles",
  "Cerámica",
  "Piedra de Huamanga",
  "Tablas de Sarhua",
];

export const SEED_ARTISANS: Artisan[] = [
  {
    slug: "taller-quispe-retablos",
    name: "Don Marcial Quispe (Muestra)",
    workshopName: "Taller Familiar Quispe",
    community: "Barrio de Santa Ana, Huamanga",
    category: "Retablos",
    yearsExperience: 28,
    bio: "Aprendió el modelado de pasta de papa y yeso junto a su padre en Santa Ana. Trabaja retablos costumbristas de dos pisos que retratan fiestas agrarias y músicos ayacuchanos, pintados a pincel fino.",
    whatsapp: "51966100101",
    yapeNumber: "966 100 101",
    isDemo: true,
  },
  {
    slug: "tejedoras-santa-ana",
    name: "Doña Marcelina Huamán (Muestra)",
    workshopName: "Telar Santa Ana",
    community: "Barrio de Santa Ana, Huamanga",
    category: "Textiles",
    yearsExperience: 22,
    bio: "Teje en telar de pedal con lana de ovino hilada a mano y teñida con cochinilla, nogal y molle. Cada tapiz lleva diseños geométricos escalonados que representan los andenes y montañas de Ayacucho.",
    whatsapp: "51966100102",
    yapeNumber: "966 100 102",
    isDemo: true,
  },
  {
    slug: "ceramica-quinua-mendoza",
    name: "Eulogio Mendoza (Muestra)",
    workshopName: "Taller Arcilla de Quinua",
    community: "Distrito de Quinua, Huamanga",
    category: "Cerámica",
    yearsExperience: 19,
    bio: "Moldea iglesias en miniatura, toritos y músicos con arcilla local de Quinua, quemados en horno artesanal a leña y decorados con engobe crema. Busca vender fuera de temporada sin depender de revendedores.",
    whatsapp: "51966100103",
    yapeNumber: "966 100 103",
    isDemo: true,
  },
  {
    slug: "taller-piedra-huamanga-cuba",
    name: "Rosaura Cuba (Muestra)",
    workshopName: "Escultura Alabastro Huamanga",
    community: "San Juan Bautista, Huamanga",
    category: "Piedra de Huamanga",
    yearsExperience: 15,
    bio: "Talla bloques de piedra de Huamanga (alabastro translúcido) con cinceles pequeños y lijado manual al agua. Sus piezas representan escenas familiares andinas con acabado pulido natural sin barnices sintéticos.",
    whatsapp: "51966100104",
    yapeNumber: "966 100 104",
    isDemo: true,
  },
  {
    slug: "pintores-de-sarhua-evanan",
    name: "Cipriano Evanan (Muestra)",
    workshopName: "Taller Memoria de Sarhua",
    community: "Comunidad de Sarhua, Víctor Fajardo",
    category: "Tablas de Sarhua",
    yearsExperience: 24,
    bio: "Pinta vigas y tablas narrativas sobre madera de molle utilizando tierras de colores y plumas finas. Cada tabla registra faenas comunales, siembra de maíz y música tradicional de Sarhua.",
    whatsapp: "51966100105",
    yapeNumber: "966 100 105",
    isDemo: true,
  },
];

export const SEED_PIECES: CraftPiece[] = [
  {
    id: "retablo-cosecha-andina",
    code: "MAKI-RET-001",
    artisanSlug: "taller-quispe-retablos",
    title: "Retablo de la Cosecha Andina",
    category: "Retablos",
    price: 220,
    estimatedIntermediaryPrice: 360,
    dimensions: "26 cm alto × 20 cm ancho (abierto 38 cm)",
    materials: "Madera cedro, pasta de papa con yeso y pigmentos naturales",
    elaborationDays: 9,
    story:
      "Esta caja de dos niveles representa la cosecha comunitaria en las alturas de Huamanga. En el nivel superior aparecen los músicos de arpa y violín, y abajo las familias recogiendo maíz. Las puertas están decoradas con flores de cantuta pintadas a mano.",
    imageUrl: "https://wrcsqslxegfcfjrioshg.supabase.co/storage/v1/object/public/piece-images/demo/retablo_ayacuchano.jpg",
    createdAt: "2026-11-18",
    shippingNote: "Caja reforzada con espuma. Envío a Lima y provincias en 2 a 4 días vía Olva o Shalom.",
    isDemo: true,
  },
  {
    id: "tapiz-andenes-cochinilla",
    code: "MAKI-TEX-002",
    artisanSlug: "tejedoras-santa-ana",
    title: "Tapiz Andenes en Tinte de Cochinilla",
    category: "Textiles",
    price: 185,
    estimatedIntermediaryPrice: 310,
    dimensions: "95 cm × 60 cm",
    materials: "Lana 100 % de ovino teñida con cochinilla, nogal e índigo",
    elaborationDays: 7,
    story:
      "Tejido íntegramente en telar de pedal en Santa Ana. Los rojos provienen de cochinilla cosechada en tunales locales y los tonos tierra de hojas de nogal. Cada franja escalonada simboliza los cultivos en pendiente de la sierra ayacuchana.",
    imageUrl: "https://wrcsqslxegfcfjrioshg.supabase.co/storage/v1/object/public/piece-images/demo/textil_santa_ana.jpg",
    createdAt: "2026-11-20",
    shippingNote: "Empaque en tela protectora. Envío nacional económico a agencia o domicilio.",
    isDemo: true,
  },
  {
    id: "iglesia-quinua-toritos",
    code: "MAKI-CER-003",
    artisanSlug: "ceramica-quinua-mendoza",
    title: "Iglesia de Quinua y Par de Toritos",
    category: "Cerámica",
    price: 130,
    estimatedIntermediaryPrice: 220,
    dimensions: "Iglesia 22 cm alto; toritos 11 cm largo",
    materials: "Arcilla roja de Quinua y engobe natural color crema",
    elaborationDays: 6,
    story:
      "En Quinua es tradición colocar una iglesia de barro sobre el techo de las casas nuevas como símbolo de protección familiar. Este conjunto fue modelado a mano, secado a la sombra durante tres días y cocido en horno de leña.",
    imageUrl: "https://wrcsqslxegfcfjrioshg.supabase.co/storage/v1/object/public/piece-images/demo/ceramica_quinua.jpg",
    createdAt: "2026-11-22",
    shippingNote: "Doble caja con viruta y burbuja para protección de cerámica frágil.",
    isDemo: true,
  },
  {
    id: "maternidad-piedra-huamanga",
    code: "MAKI-PHU-004",
    artisanSlug: "taller-piedra-huamanga-cuba",
    title: "Maternidad Andina en Piedra de Huamanga",
    category: "Piedra de Huamanga",
    price: 165,
    estimatedIntermediaryPrice: 280,
    dimensions: "18 cm alto × 9 cm base",
    materials: "Piedra de Huamanga (alabastro natural de cantera local)",
    elaborationDays: 5,
    story:
      "Tallada de un solo bloque de alabastro blanco translúcido con veta crema natural. Representa a una madre sosteniendo a su hijo envuelto en lliclla. El pulido final se realiza solo con agua y lija fina para conservar el brillo propio de la piedra.",
    imageUrl: "https://wrcsqslxegfcfjrioshg.supabase.co/storage/v1/object/public/piece-images/demo/piedra_huamanga.jpg",
    createdAt: "2026-11-25",
    shippingNote: "Caja rígida acolchada con protección en base y vértices.",
    isDemo: true,
  },
  {
    id: "tabla-sarhua-siembra-maiz",
    code: "MAKI-SAR-005",
    artisanSlug: "pintores-de-sarhua-evanan",
    title: "Tabla de Sarhua: Faena de la Siembra",
    category: "Tablas de Sarhua",
    price: 210,
    estimatedIntermediaryPrice: 340,
    dimensions: "55 cm alto × 16 cm ancho × 2 cm espesor",
    materials: "Madera de molle y pigmentos minerales naturales",
    elaborationDays: 8,
    story:
      "Inspirada en las vigas que las familias de Sarhua regalan al techar una vivienda. Narra en tres viñetas el trabajo colectivo de la siembra del maíz, el acompañamiento musical con pinkullo y el agradecimiento a los apus tutelares.",
    imageUrl: "https://wrcsqslxegfcfjrioshg.supabase.co/storage/v1/object/public/piece-images/demo/tabla_sarhua.jpg",
    createdAt: "2026-11-27",
    shippingNote: "Embalaje plano con cartón corrugado doble y esquineros rígidos.",
    isDemo: true,
  },
];
