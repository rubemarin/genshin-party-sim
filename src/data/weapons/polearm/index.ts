import type { WeaponDef } from "../../../types/sim";
import { balladofthefjords } from "./balladofthefjords";
import { bloodsoakedruins } from "./bloodsoakedruins";
import { crimsonmoonssemblance } from "./crimsonmoonssemblance";
import { deathmatch } from "./deathmatch";
import { disasterandremorse } from "./disasterandremorse";
import { engulfinglightning } from "./engulfinglightning";
import { favoniuslance } from "./favoniuslance";
import { fracturedhalo } from "./fracturedhalo";
import { lumidouceelegy } from "./lumidouceelegy";
import { primordialjadewingedspear } from "./primordialjadewingedspear";
import { prospectorsshovel } from "./prospectorsshovel";
import { staffofhoma } from "./staffofhoma";
import { staffofthescarletsands } from "./staffofthescarletsands";
import { symphonistofscents } from "./symphonistofscents";
import { tamayurateinoohanashi } from "./tamayurateinoohanashi";
import { thecatch } from "./thecatch";
import { pingmo_sig } from "./pingmo_sig";
import { zhongli_new_sig } from "./zhongli_new_sig";
import { EXTRA_POLEARMS_5 } from "./extra5";
import { EXTRA_POLEARMS_4 } from "./extra4";

export const POLEARMS: WeaponDef[] = [
  pingmo_sig,
  zhongli_new_sig,
  tamayurateinoohanashi,
  thecatch,
  balladofthefjords,
  lumidouceelegy,
  primordialjadewingedspear,
  deathmatch,
  disasterandremorse,
  fracturedhalo,
  engulfinglightning,
  bloodsoakedruins,
  favoniuslance,
  staffofhoma,
  crimsonmoonssemblance,
  staffofthescarletsands,
  prospectorsshovel,
  symphonistofscents,
  ...EXTRA_POLEARMS_5,
  ...EXTRA_POLEARMS_4,
];
