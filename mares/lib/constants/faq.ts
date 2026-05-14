export type FaqItem = { question: string; answer: string };

export const SUBSCRIPTION_FAQ: FaqItem[] = [
  {
    question: "Co když mi velikost nebo motiv nesedí?",
    answer:
      "Při registraci si nastavíš svou velikost a motivové preference. Pokud se ti kus nelíbí, máš 14 dní na výměnu nebo vrácení bez udání důvodu.",
  },
  {
    question: "Můžu předplatné kdykoliv pozastavit?",
    answer:
      `Ano. V účtu klikneš na „Pozastavit“ a další zásilka se odloží. Plně zrušit můžeš taky kdykoliv — bez výpovědní doby.`,
  },
  {
    question: "Co se posílá v sezónním a ročním plánu?",
    answer:
      "Každá sezóna má kurátorský výběr 3 kusů (mikina + tričko + nášivka, nebo tříbarevný drop). Posíláme začátkem března, června, září a prosince.",
  },
  {
    question: "Je doprava zdarma?",
    answer:
      "U sezónního a ročního plánu vždy zdarma po celé ČR a SR. U měsíčního zdarma od 2 500 Kč v košíku.",
  },
  {
    question: "Co se sázením stromů?",
    answer:
      "Spolupracujeme s českou neziskovkou Sázíme stromy. Za každý odeslaný kus zasázíme 1 strom v ČR. Účet stromů vidíš ve svém profilu.",
  },
];

export const GENERAL_FAQ: FaqItem[] = [
  {
    question: "Jak rychle dorazí moje objednávka?",
    answer:
      "Vyrábíme až po objednávce — leadtime je 4–6 týdnů u mikin a 2–3 týdny u triček. Nášivky odesíláme do 7 dní. Žádný overstock, žádný odpad.",
  },
  {
    question: "Můžu reklamovat reversibilní mikinu?",
    answer:
      "Ano, na všechny kusy platí 24měsíční záruka. Pokud něco nesedí, řešíme rychle a bez papírování.",
  },
  {
    question: "Vyrábíte v Česku?",
    answer:
      "Hlavní výrobní partner je rodinná manufaktura v Portugalsku, která pracuje s recyklovanou bavlnou už 22 let. Nášivky a balení vznikají v Praze.",
  },
];
