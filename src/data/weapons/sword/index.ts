import type { WeaponDef } from "../../../types/sim";
import { absolution } from "./absolution";
import { athameartis } from "./athameartis";
import { azurelight } from "./azurelight";
import { beyondthechrysalis } from "./beyondthechrysalis";
import { emberwell } from "./emberwell";
import { exaiphanesblade } from "./exaiphanesblade";
import { favoniussword } from "./favoniussword";
import { finaleofthedeep } from "./finaleofthedeep";
import { harbingerofdawn } from "./harbingerofdawn";
import { keyofkhajnisut } from "./keyofkhajnisut";
import { lightbearingmoonshard } from "./lightbearingmoonshard";
import { lionsroar } from "./lionsroar";
import { mistsplitterreforged } from "./mistsplitterreforged";
import { newbough } from "./newbough";
import { peakpatrolsong } from "./peakpatrolsong";
import { sapwoodblade } from "./sapwoodblade";
import { skywardblade } from "./skywardblade";
import { splendoroftranquilwaters } from "./splendoroftranquilwaters";
import { thedockhandsassistant } from "./thedockhandsassistant";
import { whitelakefrostfeather } from "./whitelakefrostfeather";
import { wolffang } from "./wolffang";
import { EXTRA_SWORDS_5 } from "./extra5";
import { EXTRA_SWORDS_4 } from "./extra4";

export const SWORDS: WeaponDef[] = [
  lightbearingmoonshard,
  lionsroar,
  sapwoodblade,
  skywardblade,
  emberwell,
  peakpatrolsong,
  newbough,
  exaiphanesblade,
  finaleofthedeep,
  wolffang,
  whitelakefrostfeather,
  keyofkhajnisut,
  thedockhandsassistant,
  azurelight,
  beyondthechrysalis,
  favoniussword,
  absolution,
  mistsplitterreforged,
  splendoroftranquilwaters,
  harbingerofdawn,
  athameartis,
  ...EXTRA_SWORDS_5,
  ...EXTRA_SWORDS_4,
];
