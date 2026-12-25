import type { WeaponDef } from "../../../types/sim";
import { amosbow } from "./amosbow";
import { astralvulturescrimsonplumage } from "./astralvulturescrimsonplumage";
import { breezebornerefrain } from "./breezebornerefrain";
import { chainbreaker } from "./chainbreaker";
import { favoniuswarbow } from "./favoniuswarbow";
import { flowerwreathedfeathers } from "./flowerwreathedfeathers";
import { goldenfrostboundoath } from "./goldenfrostboundoath";
import { hunterspath } from "./hunterspath";
import { jadevista } from "./jadevista";
import { rainbowserpentsrainbow } from "./rainbowserpentsrainbow";
import { sacrificialbow } from "./sacrificialbow";
import { scionoftheblazingsun } from "./scionoftheblazingsun";
import { silverdawn } from "./silverdawn";
import { slingshot } from "./slingshot";
import { thefirstgreatmagic } from "./thefirstgreatmagic";
import { thunderingpulse } from "./thunderingpulse";
import { EXTRA_BOWS_5 } from "./extra5";
import { EXTRA_BOWS_4 } from "./extra4";

export const BOWS: WeaponDef[] = [
  amosbow,
  chainbreaker,
  jadevista,
  thefirstgreatmagic,
  slingshot,
  astralvulturescrimsonplumage,
  scionoftheblazingsun,
  hunterspath,
  silverdawn,
  sacrificialbow,
  flowerwreathedfeathers,
  rainbowserpentsrainbow,
  favoniuswarbow,
  goldenfrostboundoath,
  breezebornerefrain,
  thunderingpulse,
  ...EXTRA_BOWS_5,
  ...EXTRA_BOWS_4,
];
