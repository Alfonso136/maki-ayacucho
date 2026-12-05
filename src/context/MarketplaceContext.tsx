"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  type Artisan,
  type CraftCategory,
  type CraftPiece,
  SEED_ARTISANS,
  SEED_PIECES,
} from "@/data/seedData";
import {
  type DbArtisanRow,
  type DbPieceRow,
  getSupabaseClient,
  isSupabaseConfigured,
} from "@/lib/supabase";

function mapDbArtisan(row: DbArtisanRow): Artisan {
  return {
    slug: row.slug,
    name: row.name,
    workshopName: row.workshop_name,
    community: row.community,
    category: row.category as CraftCategory,
    yearsExperience: row.years_experience,
    bio: row.bio,
    whatsapp: row.whatsapp,
    yapeNumber: row.yape_number,
    isDemo: row.is_demo,
  };
}

function mapDbPiece(row: DbPieceRow): CraftPiece {
  return {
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
}

export interface PublishResult {
  artisan: Artisan;
  piece: CraftPiece;
}

interface MarketplaceContextValue {
  artisans: Artisan[];
  pieces: CraftPiece[];
  customPiecesCount: number;
  dataSource: "supabase" | "local";
  loading: boolean;
  hydrated: boolean;
  getArtisanBySlug: (slug: string) => Artisan | undefined;
  getPieceById: (id: string) => CraftPiece | undefined;
  getPieceByCode: (code: string) => CraftPiece | undefined;
  getPiecesByArtisan: (slug: string) => CraftPiece[];
  publishArtisanAndPiece: (
    artisan: Artisan,
    piece: CraftPiece,
    photoBlob?: Blob | null
  ) => Promise<PublishResult>;
  refresh: () => Promise<void>;
}

const MarketplaceContext = createContext<MarketplaceContextValue | null>(null);

export function MarketplaceProvider({ children }: { children: React.ReactNode }) {
  const [artisans, setArtisans] = useState<Artisan[]>(SEED_ARTISANS);
  const [pieces, setPieces] = useState<CraftPiece[]>(SEED_PIECES);
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);
  const [hydrated, setHydrated] = useState<boolean>(!isSupabaseConfigured);
  const [dataSource, setDataSource] = useState<"supabase" | "local">(
    isSupabaseConfigured ? "supabase" : "local"
  );

  const loadFromSupabase = useCallback(async () => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      setDataSource("local");
      setLoading(false);
      setHydrated(true);
      return;
    }

    setLoading(true);
    try {
      const [artisansRes, piecesRes] = await Promise.all([
        supabase
          .from("artisans")
          .select("*")
          .order("is_demo", { ascending: true })
          .order("created_at", { ascending: false }),
        supabase
          .from("pieces")
          .select("*")
          .order("is_demo", { ascending: true })
          .order("created_at", { ascending: false }),
      ]);

      if (!artisansRes.error && artisansRes.data && artisansRes.data.length > 0) {
        setArtisans((artisansRes.data as DbArtisanRow[]).map(mapDbArtisan));
      }
      if (!piecesRes.error && piecesRes.data && piecesRes.data.length > 0) {
        setPieces((piecesRes.data as DbPieceRow[]).map(mapDbPiece));
      }
      setDataSource("supabase");
    } catch {
      // Fall back silently to seed data if offline
    } finally {
      setLoading(false);
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    void loadFromSupabase();
  }, [loadFromSupabase]);

  const publishArtisanAndPiece = async (
    artisan: Artisan,
    piece: CraftPiece,
    photoBlob?: Blob | null
  ): Promise<PublishResult> => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      setArtisans((prev) =>
        prev.some((a) => a.slug === artisan.slug) ? prev : [artisan, ...prev]
      );
      setPieces((prev) => [piece, ...prev]);
      return { artisan, piece };
    }

    // 1. Upload image to Supabase Storage if the artisan selected a real photo
    let finalImageUrl = piece.imageUrl;
    if (photoBlob) {
      const filePath = `${artisan.slug}/${piece.code.toLowerCase()}-${Date.now()}.jpg`;
      const { error: uploadError } = await supabase.storage
        .from("piece-images")
        .upload(filePath, photoBlob, {
          contentType: "image/jpeg",
          cacheControl: "3600",
          upsert: false,
        });

      if (uploadError) {
        throw new Error(`No se pudo subir la foto a Supabase Storage: ${uploadError.message}`);
      }

      const { data: publicData } = supabase.storage
        .from("piece-images")
        .getPublicUrl(filePath);
      finalImageUrl = publicData.publicUrl;
    }

    // 2. Insert artisan if this workshop slug does not exist yet
    const existingArtisan = artisans.find((a) => a.slug === artisan.slug);
    let savedArtisan = artisan;

    if (!existingArtisan) {
      const { error: artisanError } = await supabase.from("artisans").insert({
        slug: artisan.slug,
        name: artisan.name,
        workshop_name: artisan.workshopName,
        community: artisan.community,
        category: artisan.category,
        years_experience: artisan.yearsExperience,
        bio: artisan.bio,
        whatsapp: artisan.whatsapp,
        yape_number: artisan.yapeNumber,
        is_demo: false,
      });

      // Ignore 23505 (duplicate slug if another session already created the workshop)
      if (artisanError && artisanError.code !== "23505") {
        throw new Error(`No se pudo registrar el taller: ${artisanError.message}`);
      }
    } else {
      savedArtisan = existingArtisan;
    }

    // 3. Insert piece
    const { error: pieceError } = await supabase.from("pieces").insert({
      id: piece.id,
      code: piece.code,
      artisan_slug: savedArtisan.slug,
      title: piece.title,
      category: piece.category,
      price: piece.price,
      estimated_intermediary_price: piece.estimatedIntermediaryPrice ?? null,
      dimensions: piece.dimensions,
      materials: piece.materials,
      elaboration_days: piece.elaborationDays,
      story: piece.story,
      image_url: finalImageUrl,
      shipping_note: piece.shippingNote,
      is_demo: false,
    });

    if (pieceError) {
      throw new Error(`No se pudo guardar la pieza: ${pieceError.message}`);
    }

    const savedPiece: CraftPiece = {
      ...piece,
      artisanSlug: savedArtisan.slug,
      imageUrl: finalImageUrl,
    };

    // Update local UI immediately and refresh in background
    setArtisans((prev) =>
      prev.some((a) => a.slug === savedArtisan.slug) ? prev : [savedArtisan, ...prev]
    );
    setPieces((prev) => [savedPiece, ...prev]);

    return { artisan: savedArtisan, piece: savedPiece };
  };

  const customPiecesCount = pieces.filter((p) => !p.isDemo).length;

  const value: MarketplaceContextValue = {
    artisans,
    pieces,
    customPiecesCount,
    dataSource,
    loading,
    hydrated,
    getArtisanBySlug: (slug) => artisans.find((a) => a.slug === slug),
    getPieceById: (id) => pieces.find((p) => p.id === id),
    getPieceByCode: (code) =>
      pieces.find((p) => p.code.toLowerCase() === code.trim().toLowerCase()),
    getPiecesByArtisan: (slug) => pieces.filter((p) => p.artisanSlug === slug),
    publishArtisanAndPiece,
    refresh: loadFromSupabase,
  };

  return (
    <MarketplaceContext.Provider value={value}>
      {children}
    </MarketplaceContext.Provider>
  );
}

export function useMarketplace() {
  const ctx = useContext(MarketplaceContext);
  if (!ctx) {
    throw new Error("useMarketplace must be used within MarketplaceProvider");
  }
  return ctx;
}
