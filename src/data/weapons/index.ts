import type { WeaponDef } from "../../types/sim";
import { BOWS } from "./bow";
import { CATALYSTS } from "./catalyst";
import { CLAYMORES } from "./claymore";
import { POLEARMS } from "./polearm";
import { SWORDS } from "./sword";

export const WEAPONS: WeaponDef[] = [...SWORDS, ...CLAYMORES, ...POLEARMS, ...CATALYSTS, ...BOWS];

export const WEAPON_MAP = new Map<string, WeaponDef>(
  WEAPONS.map((w) => [w.id, w]),
);

const WEAPON_FLAT_MAP = new Map<string, WeaponDef>(
  WEAPONS.map((w) => [w.id.replace(/_/g, ""), w]),
);

export function getWeaponById(id: string): WeaponDef {
  return (
    WEAPON_MAP.get(id) ??
    WEAPON_FLAT_MAP.get(id.replace(/_/g, "")) ??
    WEAPONS[0]
  );
}
