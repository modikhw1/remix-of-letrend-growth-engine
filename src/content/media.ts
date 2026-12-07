import type { ImageId } from "./types";
// Bilder och klipp. Ingen copy här: texter ligger i innehållsfilerna.
// Källor och licenser: se src/assets/photos/KALLOR.md.
import barVideo from "@/assets/clips/elviras-bar.mp4";
import barRead from "@/assets/clips/elviras-bar-read.mp4";
import barPoster from "@/assets/clips/elviras-bar-poster.webp";
import klockanVideo from "@/assets/clips/elviras-klockan.mp4";
import klockanPoster from "@/assets/clips/elviras-klockan-poster.webp";
import barVinkar from "@/assets/clips/bar-vinkar.webp";
import barSkvaller from "@/assets/clips/bar-skvaller.webp";
import barGast from "@/assets/clips/bar-gast.webp";
import barShaker from "@/assets/clips/bar-shaker.webp";
import klockanKock from "@/assets/clips/klockan-kock.webp";
import klockanSpringer from "@/assets/clips/klockan-springer.webp";
import klockanBar from "@/assets/clips/klockan-bar.webp";
import klockanBar2 from "@/assets/clips/klockan-bar2.webp";
import utePizza from "@/assets/clips/ute-pizza.webp";
import uteSpritz from "@/assets/clips/ute-spritz.webp";
import uteRakor from "@/assets/clips/ute-rakor.webp";

import renderBar0 from "@/assets/clips/render-bar-0.webp";
import renderBar1 from "@/assets/clips/render-bar-1.webp";
import renderBar2 from "@/assets/clips/render-bar-2.webp";
import renderBar3 from "@/assets/clips/render-bar-3.webp";
import renderKafe0 from "@/assets/clips/render-kafe-0.webp";
import renderKafe2 from "@/assets/clips/render-kafe-2.webp";
import renderKafe3 from "@/assets/clips/render-kafe-3.webp";
import renderGrill0 from "@/assets/clips/render-grill-0.webp";
import renderGrill3 from "@/assets/clips/render-grill-3.webp";

import teamPizza from "@/assets/photos/team-pizza.webp";
import teamTavla from "@/assets/photos/team-tavla.webp";
import teamKvall from "@/assets/photos/team-kvall.webp";
import studioOrange from "@/assets/photos/studio-orange.webp";
import studioVagg from "@/assets/photos/studio-vagg.webp";
import filmarMat from "@/assets/photos/filmar-mat.webp";
import filmarStativ from "@/assets/photos/filmar-stativ.webp";
import filmarTallrik from "@/assets/photos/filmar-tallrik.webp";
import kokSkratt from "@/assets/photos/kok-skratt.webp";
import kockar from "@/assets/photos/kockar.webp";
import kokEld from "@/assets/photos/kok-eld.webp";
import baristaLer from "@/assets/photos/barista-ler.webp";
import baristorPratar from "@/assets/photos/baristor-pratar.webp";
import baristaKeps from "@/assets/photos/barista-keps.webp";
import baristorKram from "@/assets/photos/baristor-kram.webp";
import barSkratt from "@/assets/photos/bar-skratt.webp";
import cutTeam from "@/assets/photos/cut-team.webp";
import cutBarista from "@/assets/photos/cut-barista.webp";
import cutWave from "@/assets/photos/cut-wave.webp";

/** Riktiga klipp från @restaurangelviras. `beats` är starttiden i sekunder för varje slag. */
export const clips = {
  bar: {
    handle: "@restaurangelviras",
    video: barVideo,
    read: barRead,
    poster: barPoster,
    duration: 9.87,
    beats: [0, 6.03, 7.13, 8.47],
    // Färdigrenderade versioner av samma klipp i en annan lokal. Finns ingen fil visas realtidsscenen.
    versions: {} as Partial<Record<"kafe" | "bar" | "grill", { video: string; poster?: string }>>,
  },
  klockan: {
    handle: "@restaurangelviras",
    video: klockanVideo,
    poster: klockanPoster,
    duration: 14.81,
    beats: [0, 1.97, 4.6, 7.73, 11.3],
  },
  ute: {
    handle: "@restaurangelviras",
    poster: utePizza,
    duration: 15.63,
  },
};

/** Stillbilder ur klippen, 9:16. */
export const frames = {
  barVinkar,
  barSkvaller,
  barGast,
  barShaker,
  klockanKock,
  klockanSpringer,
  klockanBar,
  klockanBar2,
  utePizza,
  uteSpritz,
  uteRakor,
} as const;

/** Foton från bildbank. Personerna är inte LeTrends personal eller kunder. */
export const photos = {
  teamPizza,
  teamTavla,
  teamKvall,
  studioOrange,
  studioVagg,
  filmarMat,
  filmarStativ,
  filmarTallrik,
  kokSkratt,
  kockar,
  kokEld,
  baristaLer,
  baristorPratar,
  baristaKeps,
  baristorKram,
  barSkratt,
} as const;

/** Frilagda motiv med genomskinlig bakgrund. */
export const cutouts = { team: cutTeam, barista: cutBarista, wave: cutWave } as const;

/** Bilder som produktskärmarna slår upp via id i innehållsfilerna. */
export const images: Record<ImageId, string> = {
  ...frames,
  renderBar0,
  renderBar1,
  renderBar2,
  renderBar3,
  renderKafe0,
  renderKafe2,
  renderKafe3,
  renderGrill0,
  renderGrill3,
  fotoKockar: kockar,
  fotoKokEld: kokEld,
  fotoKokSkratt: kokSkratt,
  fotoBarista: baristaLer,
  fotoBaristor: baristorPratar,
  fotoBar: barSkratt,
  fotoKeps: baristaKeps,
  fotoKram: baristorKram,
};
