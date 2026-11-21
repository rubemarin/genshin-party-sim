import { CLASSIC_CHARACTERS } from "./classic";
import { EXPANDED_CHARACTERS } from "./expanded";
import { applyCharacterOverrides } from "./overrides";
import { ROSTER_CHARACTERS } from "./roster";
import { STELLAR_CHARACTERS } from "./stellar";
import type { CharacterDef } from "../../types/sim";

export const CHARACTERS: CharacterDef[] = applyCharacterOverrides([
  ...STELLAR_CHARACTERS,
  ...CLASSIC_CHARACTERS,
  ...EXPANDED_CHARACTERS,
  ...ROSTER_CHARACTERS,
]);

export const CHARACTER_MAP = new Map<string, CharacterDef>(
  CHARACTERS.map((c) => [c.id, c]),
);

export function getCharacterById(id: string): CharacterDef {
  return CHARACTER_MAP.get(id) ?? CHARACTERS[0];
}
