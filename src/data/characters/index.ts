import { CLASSIC_CHARACTERS } from "./classic";
import { STELLAR_CHARACTERS } from "./stellar";
import type { CharacterDef } from "../../types/sim";

export const CHARACTERS: CharacterDef[] = [
  ...STELLAR_CHARACTERS,
  ...CLASSIC_CHARACTERS,
];

export const CHARACTER_MAP = new Map<string, CharacterDef>(
  CHARACTERS.map((c) => [c.id, c]),
);

export function getCharacterById(id: string): CharacterDef {
  return CHARACTER_MAP.get(id) ?? CHARACTERS[0];
}
