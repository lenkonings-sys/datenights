import {
  Utensils,
  Sun,
  Sparkles,
  Wine,
  Palette,
  Moon,
  Home,
  TreePine,
  Music,
  Camera,
  Dumbbell,
  Heart,
  Map,
  Coffee,
  Gamepad2,
  Bike,
  Drama,
  Flame,
  IceCreamCone,
  BookOpen,
  type LucideIcon,
  ShoppingBag,
} from "lucide-react";

// ============================================
// TYPES
// ============================================
export type Sfeer = "Romantisch" | "Spannend" | "Creatief" | "Actief" | "Ontspannen" | "Rustig";
export type BudgetRange = "Gratis" | "€0-25" | "€25-50" | "€50-100" | "€100+";
export type Locatie = "Binnen" | "Buiten";
export type Tijdstip = "Overdag" | "Avond";
export type DuurRange = "1-2 uur" | "2-3 uur" | "Halve dag" | "Hele dag";
export type Categorie = "Culinair" | "Actief" | "Creatief" | "Buiten" | "Thuis" | "Entertainment" | "Cultuur" | "Avontuur";

export interface DateIdee {
  id: string;
  naam: string;
  beschrijving: string;
  categorie: Categorie;
  budget: BudgetRange;
  duur: DuurRange;
  locatie: Locatie;
  tijdstip: Tijdstip;
  sfeer: Sfeer[];
  icon: LucideIcon;
  tip: string;
  abcLetter: string;
  steden?: string[];
  shopLink?: string;
  seizoen?: ("Lente" | "Zomer" | "Herfst" | "Winter")[];
}

// ============================================
// ALLE DATE IDEEËN
// ============================================
export const dateIdeeën: DateIdee[] = [
  // === A ===
  {
    id: "aquarium",
    naam: "Aquarium bezoeken",
    beschrijving: "Dwaal samen langs kleurrijke vissen, haaien en kwallen. Romantisch én leerzaam!",
    categorie: "Cultuur",
    budget: "€25-50",
    duur: "2-3 uur",
    locatie: "Binnen",
    tijdstip: "Overdag",
    sfeer: ["Romantisch", "Rustig"],
    icon: Sparkles,
    tip: "Ga op een doordeweekse dag voor minder drukte.",
    abcLetter: "A",
    steden: ["Amsterdam", "Rotterdam"],
  },
  {
    id: "avondwandeling",
    naam: "Avondwandeling met lichtjes",
    beschrijving: "Wandel door de verlichte straten van de stad. Neem warme chocolademelk mee en geniet van de sfeer.",
    categorie: "Buiten",
    budget: "Gratis",
    duur: "1-2 uur",
    locatie: "Buiten",
    tijdstip: "Avond",
    sfeer: ["Romantisch", "Rustig"],
    icon: Moon,
    tip: "Extra magisch tijdens de feestdagen met kerstverlichting!",
    abcLetter: "A",
    seizoen: ["Herfst", "Winter"],
  },

  // === B ===
  {
    id: "bowlen",
    naam: "Bowlen",
    beschrijving: "Klassiek maar altijd leuk! Daag elkaar uit op de bowlingbaan en verlies met stijl.",
    categorie: "Actief",
    budget: "€25-50",
    duur: "1-2 uur",
    locatie: "Binnen",
    tijdstip: "Avond",
    sfeer: ["Actief", "Spannend"],
    icon: Dumbbell,
    tip: "Maak er een wedstrijd van — de verliezer betaalt het eten!",
    abcLetter: "B",
    steden: ["Amsterdam", "Rotterdam", "Utrecht", "Den Haag", "Eindhoven"],
  },
  {
    id: "bierproeverij",
    naam: "Bierproeverij",
    beschrijving: "Ontdek samen lokale brouwerijen en proef speciaalbieren. Van IPA tot tripel!",
    categorie: "Culinair",
    budget: "€25-50",
    duur: "2-3 uur",
    locatie: "Binnen",
    tijdstip: "Avond",
    sfeer: ["Ontspannen", "Creatief"],
    icon: Coffee,
    tip: "Vraag om een rondleiding door de brouwerij!",
    abcLetter: "B",
    steden: ["Amsterdam", "Utrecht", "Den Haag"],
  },

  // === C ===
  {
    id: "cocktails-maken",
    naam: "Cocktails maken",
    beschrijving: "Koop ingrediënten en leer samen cocktails mixen. Mojito, espresso martini of iets eigens!",
    categorie: "Thuis",
    budget: "€0-25",
    duur: "1-2 uur",
    locatie: "Binnen",
    tijdstip: "Avond",
    sfeer: ["Creatief", "Romantisch"],
    icon: Wine,
    tip: "Zoek een YouTube tutorial en maak er een challenge van!",
    abcLetter: "C",
  },
  {
    id: "comedy-show",
    naam: "Comedy show bezoeken",
    beschrijving: "Lach samen tranen bij een stand-up comedy avond. Humor verbindt!",
    categorie: "Entertainment",
    budget: "€25-50",
    duur: "2-3 uur",
    locatie: "Binnen",
    tijdstip: "Avond",
    sfeer: ["Ontspannen", "Actief"],
    icon: Drama,
    tip: "Check lokale open mic avonden — vaak gratis!",
    abcLetter: "C",
    steden: ["Amsterdam", "Rotterdam", "Utrecht"],
  },

  // === D ===
  {
    id: "dansles",
    naam: "Dansles voor twee",
    beschrijving: "Leer samen salsa, bachata of tango. Onhandig maar romantisch!",
    categorie: "Actief",
    budget: "€25-50",
    duur: "1-2 uur",
    locatie: "Binnen",
    tijdstip: "Avond",
    sfeer: ["Romantisch", "Actief"],
    icon: Music,
    tip: "Veel dansstudio's bieden een gratis proefles aan!",
    abcLetter: "D",
    steden: ["Amsterdam", "Rotterdam", "Utrecht", "Den Haag"],
  },

  // === E ===
  {
    id: "escape-room",
    naam: "Escape Room",
    beschrijving: "Test jullie teamwork in een spannende escape room. Kunnen jullie samen ontsnappen?",
    categorie: "Actief",
    budget: "€25-50",
    duur: "1-2 uur",
    locatie: "Binnen",
    tijdstip: "Overdag",
    sfeer: ["Spannend", "Actief"],
    icon: Sparkles,
    tip: "Kies een thema dat jullie allebei leuk vinden!",
    abcLetter: "E",
    steden: ["Amsterdam", "Rotterdam", "Utrecht", "Den Haag", "Eindhoven"],
  },

  // === F ===
  {
    id: "fietstocht",
    naam: "Fietstocht langs het water",
    beschrijving: "Pak de fietsen en rij langs een rivier, kanaal of de kust. Stop onderweg voor een terrasje.",
    categorie: "Buiten",
    budget: "€0-25",
    duur: "Halve dag",
    locatie: "Buiten",
    tijdstip: "Overdag",
    sfeer: ["Actief", "Ontspannen"],
    icon: Bike,
    tip: "Plan een leuke lunch-stop halverwege!",
    abcLetter: "F",
    seizoen: ["Lente", "Zomer"],
  },
  {
    id: "fondue-avond",
    naam: "Fondue avond thuis",
    beschrijving: "Kaasfondue, chocoladefondue of allebei! Gezellig dippen en kletsen.",
    categorie: "Thuis",
    budget: "€0-25",
    duur: "2-3 uur",
    locatie: "Binnen",
    tijdstip: "Avond",
    sfeer: ["Romantisch", "Ontspannen"],
    icon: Flame,
    tip: "Combineer kaasfondue als hoofdgerecht met chocoladefondue als dessert!",
    abcLetter: "F",
    seizoen: ["Herfst", "Winter"],
  },

  // === G ===
  {
    id: "grachtenvaart",
    naam: "Grachtenvaart",
    beschrijving: "Vaar door de verlichte grachten terwijl je geniet van champagne en elkaars gezelschap.",
    categorie: "Entertainment",
    budget: "€50-100",
    duur: "1-2 uur",
    locatie: "Buiten",
    tijdstip: "Avond",
    sfeer: ["Romantisch", "Ontspannen"],
    icon: Map,
    tip: "Boek een privé sloep voor extra romantiek!",
    abcLetter: "G",
    steden: ["Amsterdam", "Utrecht", "Den Haag"],
  },
  {
    id: "game-avond",
    naam: "Game avond",
    beschrijving: "Bordspellen, kaartspellen of videogames — maak er een gezellige competitie van!",
    categorie: "Thuis",
    budget: "Gratis",
    duur: "2-3 uur",
    locatie: "Binnen",
    tijdstip: "Avond",
    sfeer: ["Spannend", "Ontspannen"],
    icon: Gamepad2,
    tip: "Probeer coöperatieve spellen voor extra teamwork!",
    abcLetter: "G",
  },

  // === H ===
  {
    id: "high-tea",
    naam: "High Tea",
    beschrijving: "Geniet samen van scones, sandwiches en thee in een chique setting.",
    categorie: "Culinair",
    budget: "€25-50",
    duur: "2-3 uur",
    locatie: "Binnen",
    tijdstip: "Overdag",
    sfeer: ["Romantisch", "Ontspannen"],
    icon: Coffee,
    tip: "Veel hotels bieden prachtige high tea arrangementen aan!",
    abcLetter: "H",
    steden: ["Amsterdam", "Rotterdam", "Utrecht", "Den Haag"],
  },

  // === I ===
  {
    id: "ijsjes-tour",
    naam: "IJsjes tour",
    beschrijving: "Bezoek meerdere ijssalons in de stad en proef overal een ander smaakje. Wie vindt het lekkerste ijs?",
    categorie: "Culinair",
    budget: "€0-25",
    duur: "2-3 uur",
    locatie: "Buiten",
    tijdstip: "Overdag",
    sfeer: ["Ontspannen", "Creatief"],
    icon: IceCreamCone,
    tip: "Maak er een top-3 van en deel jullie winnaar op social media!",
    abcLetter: "I",
    seizoen: ["Lente", "Zomer"],
  },

  // === K ===
  {
    id: "kookworkshop",
    naam: "Kookworkshop voor twee",
    beschrijving: "Leer samen een nieuw gerecht maken bij een lokale kookstudio. Van pasta tot sushi!",
    categorie: "Culinair",
    budget: "€50-100",
    duur: "2-3 uur",
    locatie: "Binnen",
    tijdstip: "Avond",
    sfeer: ["Romantisch", "Creatief"],
    icon: Utensils,
    tip: "Boek een privé workshop voor extra romantiek!",
    abcLetter: "K",
    steden: ["Amsterdam", "Rotterdam", "Utrecht", "Den Haag", "Eindhoven"],
  },
  {
    id: "karaoke",
    naam: "Karaoke avond",
    beschrijving: "Zing jullie longen uit je lijf! Privé karaoke kamers zijn perfect voor stellen.",
    categorie: "Entertainment",
    budget: "€25-50",
    duur: "1-2 uur",
    locatie: "Binnen",
    tijdstip: "Avond",
    sfeer: ["Actief", "Spannend"],
    icon: Music,
    tip: "Kies een duet dat jullie allebei kennen!",
    abcLetter: "K",
    steden: ["Amsterdam", "Rotterdam"],
  },

  // === L ===
  {
    id: "live-muziek",
    naam: "Live muziek of concert",
    beschrijving: "Bezoek samen een live optreden — van een intiem café-concert tot een groot festival.",
    categorie: "Entertainment",
    budget: "€25-50",
    duur: "2-3 uur",
    locatie: "Binnen",
    tijdstip: "Avond",
    sfeer: ["Spannend", "Actief"],
    icon: Music,
    tip: "Kies een artiest die jullie allebei nog niet kennen!",
    abcLetter: "L",
    steden: ["Amsterdam", "Rotterdam", "Utrecht"],
  },

  // === M ===
  {
    id: "moord-mysterie",
    naam: "Moord-Mysterie Avond",
    beschrijving: "Los samen een moordzaak op! Download ons Moord-Mysterie pakket en beleef een avond vol spanning.",
    categorie: "Thuis",
    budget: "€0-25",
    duur: "2-3 uur",
    locatie: "Binnen",
    tijdstip: "Avond",
    sfeer: ["Spannend", "Creatief"],
    icon: Sparkles,
    tip: "Bestel ons 'Het Laatste Diner' pakket in de shop!",
    abcLetter: "M",
    shopLink: "/shop",
  },
  {
    id: "museum",
    naam: "Museum bezoeken",
    beschrijving: "Ontdek samen kunst, geschiedenis of wetenschap. Bespreek daarna jullie favoriete stuk bij een koffie.",
    categorie: "Cultuur",
    budget: "€25-50",
    duur: "2-3 uur",
    locatie: "Binnen",
    tijdstip: "Overdag",
    sfeer: ["Rustig", "Creatief"],
    icon: BookOpen,
    tip: "Veel musea hebben op bepaalde avonden late openings met speciale sfeer!",
    abcLetter: "M",
    steden: ["Amsterdam", "Rotterdam", "Den Haag", "Utrecht"],
  },

  // === N ===
  {
    id: "nachtmarkt",
    naam: "Nachtmarkt bezoeken",
    beschrijving: "Proef streetfood, ontdek kraampjes en geniet van de sfeer op een avondmarkt.",
    categorie: "Culinair",
    budget: "€25-50",
    duur: "2-3 uur",
    locatie: "Buiten",
    tijdstip: "Avond",
    sfeer: ["Ontspannen", "Creatief"],
    icon: Map,
    tip: "Deel alles zodat jullie zoveel mogelijk kunnen proeven!",
    abcLetter: "N",
    steden: ["Amsterdam", "Rotterdam"],
    seizoen: ["Lente", "Zomer"],
  },

  // === O ===
  {
    id: "open-lucht-bioscoop",
    naam: "Openlucht bioscoop",
    beschrijving: "Kijk samen een film onder de sterren. Neem een kleed en snacks mee!",
    categorie: "Entertainment",
    budget: "€0-25",
    duur: "2-3 uur",
    locatie: "Buiten",
    tijdstip: "Avond",
    sfeer: ["Romantisch", "Ontspannen"],
    icon: Camera,
    tip: "Check lokale evenementen — veel steden organiseren dit in de zomer!",
    abcLetter: "O",
    seizoen: ["Zomer"],
  },

  // === P ===
  {
    id: "picknick",
    naam: "Picknick in het park",
    beschrijving: "Pak een mand in met lekkers, zoek een mooi plekje en geniet samen van de zon.",
    categorie: "Buiten",
    budget: "€0-25",
    duur: "2-3 uur",
    locatie: "Buiten",
    tijdstip: "Overdag",
    sfeer: ["Romantisch", "Rustig"],
    icon: Sun,
    tip: "Neem een bluetooth speaker mee voor sfeervolle muziek.",
    abcLetter: "P",
    seizoen: ["Lente", "Zomer"],
  },
  {
    id: "pottery",
    naam: "Pottery / klei workshop",
    beschrijving: "Maak samen iets moois van klei. Denk Ghost-de-film maar dan met meer lachen!",
    categorie: "Creatief",
    budget: "€25-50",
    duur: "2-3 uur",
    locatie: "Binnen",
    tijdstip: "Overdag",
    sfeer: ["Creatief", "Romantisch"],
    icon: Palette,
    tip: "Maak iets voor elkaar als aandenken!",
    abcLetter: "P",
    steden: ["Amsterdam", "Rotterdam", "Utrecht"],
  },

  // === R ===
  {
    id: "rooftop-bar",
    naam: "Rooftop bar bezoeken",
    beschrijving: "Geniet van cocktails met uitzicht over de stad. Perfect voor een zomeravond!",
    categorie: "Culinair",
    budget: "€25-50",
    duur: "1-2 uur",
    locatie: "Buiten",
    tijdstip: "Avond",
    sfeer: ["Romantisch", "Ontspannen"],
    icon: Wine,
    tip: "Ga rond zonsondergang voor het mooiste uitzicht!",
    abcLetter: "R",
    steden: ["Amsterdam", "Rotterdam", "Den Haag"],
    seizoen: ["Lente", "Zomer"],
  },

  // === S ===
  {
    id: "schilderen",
    naam: "Schilderen met een drankje",
    beschrijving: "Volg samen een schilderworkshop terwijl jullie genieten van wijn. Geen talent nodig!",
    categorie: "Creatief",
    budget: "€25-50",
    duur: "2-3 uur",
    locatie: "Binnen",
    tijdstip: "Avond",
    sfeer: ["Creatief", "Ontspannen"],
    icon: Palette,
    tip: "Schilder elkaars portret voor een grappig resultaat!",
    abcLetter: "S",
    steden: ["Amsterdam", "Rotterdam", "Utrecht", "Eindhoven"],
  },
  {
    id: "spa-thuis",
    naam: "Spa & Wellness avond thuis",
    beschrijving: "Maak van jullie badkamer een mini-spa. Gezichtsmaskers, kaarsen en samen ontspannen.",
    categorie: "Thuis",
    budget: "€0-25",
    duur: "1-2 uur",
    locatie: "Binnen",
    tijdstip: "Avond",
    sfeer: ["Romantisch", "Ontspannen"],
    icon: Sparkles,
    tip: "Koop van tevoren lekkere gezichtsmaskers en badbruisballen!",
    abcLetter: "S",
  },
  {
    id: "sterren-kijken",
    naam: "Sterren kijken",
    beschrijving: "Rij naar een donkere plek buiten de stad, leg een kleed neer en bewonder de sterrenhemel.",
    categorie: "Buiten",
    budget: "Gratis",
    duur: "1-2 uur",
    locatie: "Buiten",
    tijdstip: "Avond",
    sfeer: ["Romantisch", "Rustig"],
    icon: Moon,
    tip: "Download een sterrenkaart-app om sterrenbeelden te herkennen!",
    abcLetter: "S",
    seizoen: ["Herfst", "Winter"],
  },

  // === T ===
  {
    id: "thuis-bioscoop",
    naam: "Thuis bioscoop avond",
    beschrijving: "Bouw een fort van dekens, maak popcorn, dim de lichten en kijk jullie favoriete film.",
    categorie: "Thuis",
    budget: "Gratis",
    duur: "2-3 uur",
    locatie: "Binnen",
    tijdstip: "Avond",
    sfeer: ["Ontspannen", "Romantisch"],
    icon: Home,
    tip: "Laat de ander de film kiezen — geen klagen!",
    abcLetter: "T",
  },

  // === U ===
  {
    id: "uit-eten",
    naam: "Uit eten bij een nieuw restaurant",
    beschrijving: "Probeer samen een restaurant waar jullie nog nooit zijn geweest. Avontuurlijk bestellen!",
    categorie: "Culinair",
    budget: "€50-100",
    duur: "2-3 uur",
    locatie: "Binnen",
    tijdstip: "Avond",
    sfeer: ["Romantisch", "Ontspannen"],
    icon: Utensils,
    tip: "Laat de ander bestellen voor jou — verrassingseffect!",
    abcLetter: "U",
    steden: ["Amsterdam", "Rotterdam", "Utrecht", "Den Haag", "Eindhoven"],
  },

  // === V ===
  {
    id: "vintage-shoppen",
    naam: "Vintage shoppen",
    beschrijving: "Zoek samen naar pareltjes in kringloopwinkels en vintage shops. Wie vindt de gekste outfit?",
    categorie: "Creatief",
    budget: "€0-25",
    duur: "2-3 uur",
    locatie: "Binnen",
    tijdstip: "Overdag",
    sfeer: ["Creatief", "Actief"],
    icon: ShoppingBag,
    tip: "Kies een outfit voor elkaar en draag het de rest van de dag!",
    abcLetter: "V",
    steden: ["Amsterdam", "Rotterdam", "Utrecht"],
  },

  // === W ===
  {
    id: "wijnproeverij",
    naam: "Wijnproeverij",
    beschrijving: "Ontdek samen nieuwe wijnen bij een lokale wijnbar. Proef, leer en geniet!",
    categorie: "Culinair",
    budget: "€25-50",
    duur: "2-3 uur",
    locatie: "Binnen",
    tijdstip: "Avond",
    sfeer: ["Romantisch", "Ontspannen"],
    icon: Wine,
    tip: "Vraag de sommelier om jullie favoriete wijn te kiezen.",
    abcLetter: "W",
    steden: ["Amsterdam", "Rotterdam", "Utrecht", "Den Haag"],
  },

  // === Y ===
  {
    id: "yoga-samen",
    naam: "Yoga voor twee",
    beschrijving: "Doe samen een partner yoga sessie. Ontspannend, verbindend en goed voor lijf en geest.",
    categorie: "Actief",
    budget: "€0-25",
    duur: "1-2 uur",
    locatie: "Binnen",
    tijdstip: "Overdag",
    sfeer: ["Ontspannen", "Rustig"],
    icon: Heart,
    tip: "Zoek een 'partner yoga' video op YouTube — gratis en thuis te doen!",
    abcLetter: "Y",
  },

  // === Z ===
  {
    id: "zonsondergang",
    naam: "Zonsondergang kijken",
    beschrijving: "Zoek het mooiste uitzichtpunt en kijk samen naar de zonsondergang. Simpel maar magisch.",
    categorie: "Buiten",
    budget: "Gratis",
    duur: "1-2 uur",
    locatie: "Buiten",
    tijdstip: "Avond",
    sfeer: ["Romantisch", "Rustig"],
    icon: Sun,
    tip: "Neem een fles wijn en twee glazen mee!",
    abcLetter: "Z",
    seizoen: ["Lente", "Zomer"],
  },
];

// ============================================
// HELPER FUNCTIES
// ============================================

// Haal alle unieke letters op (voor ABC pagina)
export function getAbcLetters(): string[] {
  const letters = [...new Set(dateIdeeën.map((d) => d.abcLetter))];
  return letters.sort();
}

// Haal date ideeën op per letter
export function getDatesByLetter(letter: string): DateIdee[] {
  return dateIdeeën.filter((d) => d.abcLetter === letter);
}

// Haal date ideeën op per stad
export function getDatesByStad(stad: string): DateIdee[] {
  return dateIdeeën.filter((d) => d.steden?.includes(stad));
}

// Haal alle unieke steden op
export function getSteden(): string[] {
  const steden = new Set<string>();
  dateIdeeën.forEach((d) => d.steden?.forEach((s) => steden.add(s)));
  return [...steden].sort();
}

// Haal date ideeën op per categorie
export function getDatesByCategorie(categorie: Categorie): DateIdee[] {
  return dateIdeeën.filter((d) => d.categorie === categorie);
}

// Haal date ideeën op per sfeer
export function getDatesBySfeer(sfeer: Sfeer): DateIdee[] {
  return dateIdeeën.filter((d) => d.sfeer.includes(sfeer));
}

// Haal een random date idee op
export function getRandomDate(): DateIdee {
  return dateIdeeën[Math.floor(Math.random() * dateIdeeën.length)];
}

// Filter date ideeën op meerdere criteria
export function filterDates(filters: {
  sfeer?: Sfeer[];
  budget?: BudgetRange | "Maakt niet uit";
  locatie?: Locatie | "Maakt niet uit";
  tijdstip?: Tijdstip | "Maakt niet uit";
  duur?: DuurRange | "Maakt niet uit";
  stad?: string;
  seizoen?: string;
}): DateIdee[] {
  return dateIdeeën.filter((idee) => {
    if (filters.sfeer && filters.sfeer.length > 0) {
      if (!filters.sfeer.some((s) => idee.sfeer.includes(s))) return false;
    }
    if (filters.budget && filters.budget !== "Maakt niet uit" && idee.budget !== filters.budget) {
      return false;
    }
    if (filters.locatie && filters.locatie !== "Maakt niet uit" && idee.locatie !== filters.locatie) {
      return false;
    }
    if (filters.tijdstip && filters.tijdstip !== "Maakt niet uit" && idee.tijdstip !== filters.tijdstip) {
      return false;
    }
    if (filters.duur && filters.duur !== "Maakt niet uit" && idee.duur !== filters.duur) {
      return false;
    }
    if (filters.stad) {
      if (!idee.steden?.includes(filters.stad)) return false;
    }
    if (filters.seizoen) {
      if (!idee.seizoen?.includes(filters.seizoen as "Lente" | "Zomer" | "Herfst" | "Winter")) return false;
    }
    return true;
  });
}

// Haal namen op voor het roulette wiel
export function getRouletteOpties(): string[] {
  const shuffled = [...dateIdeeën].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 12).map((d) => d.naam);
}
