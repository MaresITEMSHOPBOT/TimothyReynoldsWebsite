import type { MotifSlug } from "@/types/product";

export type Motif = {
  slug: MotifSlug;
  number: string;
  name: string;
  shortName: string;
  letters: string[];
  tagline: string;
  description: string;
  longDescription: string;
};

export const MOTIFS: Motif[] = [
  {
    slug: "slepa-socha",
    number: "01",
    name: "Slepá socha",
    shortName: "Socha",
    letters: ["LIE", "LIVE", "DIE", "DIVE"],
    tagline: "Život je plný protikladů.",
    description:
      "Stejná písmena, dvě cesty. LIE — lež. LIVE — žít. DIE — zemřít. DIVE — ponořit se. Každý den vybíráme.",
    longDescription:
      "Klasická busta bez očí. Slepá socha nás nutí sledovat sami sebe. LIE / LIVE / DIE / DIVE — čtyři slova, sedm písmen. Život je plný protikladů. Volba je vždy jen na nás.",
  },
  {
    slug: "oci-zeny",
    number: "02",
    name: "Oči ženy",
    shortName: "Oči",
    letters: ["HAVE LOVE", "HAVE HATE"],
    tagline: "Každý pohled je volba.",
    description:
      "HAVE LOVE / HAVE HATE. Stejná struktura, opačné významy. To, co vidíme, je často jen zrcadlo nás samotných.",
    longDescription:
      "Dvě ženské oči, jeden řez. Pohled, který nás zastaví. HAVE LOVE nebo HAVE HATE — záleží na rozhodnutí, ne na osobě před námi. Otevři oči a vyber si.",
  },
  {
    slug: "srdce",
    number: "03",
    name: "Srdce",
    shortName: "Srdce",
    letters: ["HEART", "EARTH", "TEAR", "HEAT", "ART", "HER"],
    tagline: "Šest slov, stejná písmena.",
    description:
      "HEART, EARTH, TEAR, HEAT, ART, HER. HEART a EARTH mají stejná písmena. Stejné jádro. Stejný puls.",
    longDescription:
      "Anatomické srdce není jen orgán. Je to anagram. HEART = EARTH = TEAR = HEAT = ART = HER. Jedna sada šesti písmen, šest různých významů. Když pečuješ o sebe, pečuješ i o planetu.",
  },
];

export function getMotifBySlug(slug: string) {
  return MOTIFS.find((m) => m.slug === slug);
}
