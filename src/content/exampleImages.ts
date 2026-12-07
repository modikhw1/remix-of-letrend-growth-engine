/**
 * Bilder till exempelverksamheterna, per id i examples.ts.
 * Byt bild här när verksamheterna byts.
 */
import johannesgrillen from "@/assets/site/johannesgrillen.jpg";
import creperieAvli from "@/assets/site/creperie-avli.jpg";

export const exampleImages: Record<string, { src: string; alt: string }> = {
  johannesgrillen: { src: johannesgrillen, alt: "Johannesgrillen i Uppsala: ett gatukök med lucka, sett utifrån i kvällsljus" },
  "creperie-avli": { src: creperieAvli, alt: "Crêperie Avli i Uppsala: innergård med uteservering och blommor" },
};
