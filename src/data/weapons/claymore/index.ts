import type { WeaponDef } from "../../../types/sim";
import { ateaspoonoftranscendence } from "./ateaspoonoftranscendence";
import { athousandblazingsuns } from "./athousandblazingsuns";
import { fangofthemountainking } from "./fangofthemountainking";
import { fruitfulhook } from "./fruitfulhook";
import { gestofthemightywolf } from "./gestofthemightywolf";
import { mailedflower } from "./mailedflower";
import { serpentspine } from "./serpentspine";
import { tidalshadow } from "./tidalshadow";
import { verdict } from "./verdict";
import { vernaltide } from "./vernaltide";
import { EXTRA_CLAYMORES_5 } from "./extra5";
import { EXTRA_CLAYMORES_4 } from "./extra4";

export const CLAYMORES: WeaponDef[] = [
  tidalshadow,
  vernaltide,
  athousandblazingsuns,
  fruitfulhook,
  fangofthemountainking,
  gestofthemightywolf,
  serpentspine,
  verdict,
  ateaspoonoftranscendence,
  mailedflower,
  ...EXTRA_CLAYMORES_5,
  ...EXTRA_CLAYMORES_4,
];
