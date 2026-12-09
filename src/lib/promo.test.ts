import { describe, it, expect } from "vitest";
import { promoPrice } from "./promo";

describe("promoPrice", () => {
  it("applies 30% at BEL AIR INDUSTRY", () => {
    expect(promoPrice({ prix_mensuel: 3000, conditions_bail: "Contrat de prestation", batiment: { nom: "BEL AIR INDUSTRY" } })).toBe(2100);
  });
  it("excludes commercial 3-6-9 leases", () => {
    expect(promoPrice({ prix_mensuel: 3000, conditions_bail: "Bail commercial 3-6-9", batiment: { nom: "BEL AIR INDUSTRY" } })).toBeNull();
  });
  it("excludes BEL AIR TEXTILE INNOVATION", () => {
    expect(promoPrice({ prix_mensuel: 3000, conditions_bail: "Contrat de prestation", batiment: { nom: "BEL AIR TEXTILE INNOVATION" } })).toBeNull();
  });
});
