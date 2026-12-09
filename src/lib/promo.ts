import type { Annonce } from "./types";

export const PROMO_RATE = 0.3;

/** 30 % promo: only BEL AIR INDUSTRY listings, never commercial 3-6-9 leases. */
export function promoPrice(a: Pick<Annonce, "prix_mensuel" | "conditions_bail"> & { batiment?: { nom: string } | null }): number | null {
  if (a.prix_mensuel == null) return null;
  if (a.conditions_bail === "Bail commercial 3-6-9") return null;
  if (a.batiment?.nom?.trim().toUpperCase() !== "BEL AIR INDUSTRY") return null;
  return Math.round(a.prix_mensuel * (1 - PROMO_RATE));
}
