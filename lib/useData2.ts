import { useState, useEffect } from "react";
import { supabase } from "./supabase";

export interface DateIdee {
  id: string;
  naam: string;
  beschrijving: string;
  categorie: string;
  budget: string;
  duur: string;
  locatie: string;
  tijdstip: string;
  sfeer: string[];
  icon: string;
  tip: string;
  abc_letter: string;
  steden: string[];
  seizoen: string[];
  shop_link: string | null;
  actief: boolean;
}

export interface Product {
  id: string;
  naam: string;
  beschrijving: string;
  lange_beschrijving: string;
  prijs: number;
  oude_prijs: number | null;
  categorie: string;
  rating: number;
  reviews: number;
  badge: string | null;
  duur: string;
  spelers: string;
  moeilijkheid: string;
  wat_krijg_je: string[];
  voor_wie: string;
  seizoen: string | null;
  actief: boolean;
}

export interface Stad {
  id: string;
  naam: string;
  emoji: string;
  actief: boolean;
  volgorde: number;
}

export function useDateIdeeen() {
  const [ideeen, setIdeeen] = useState<DateIdee[]>([]);
  const [laden, setLaden] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const { data, error } = await supabase
        .from("date_ideeen")
        .select("*")
        .eq("actief", true)
        .order("abc_letter")
        .order("naam");
      if (error) console.error("useDateIdeeen fout:", error);
      if (data) setIdeeen(data);
      setLaden(false);
    };
    fetch();
  }, []);

  return { ideeen, laden };
}

export function useProducten() {
  const [producten, setProducten] = useState<Product[]>([]);
  const [laden, setLaden] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const { data, error } = await supabase
        .from("producten")
        .select("*")
        .eq("actief", true)
        .order("volgorde");
      if (error) console.error("useProducten fout:", error);
      if (data) setProducten(data);
      setLaden(false);
    };
    fetch();
  }, []);

  return { producten, laden };
}

export function useSteden() {
  const [steden, setSteden] = useState<Stad[]>([]);
  const [laden, setLaden] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase
        .from("steden")
        .select("*")
        .eq("actief", true)
        .order("volgorde");
      if (data) setSteden(data);
      setLaden(false);
    };
    fetch();
  }, []);

  return { steden, laden };
}

// Helper functies
export function getAbcLetters(ideeen: DateIdee[]): string[] {
  return [...new Set(ideeen.map((d) => d.abc_letter))].sort();
}

export function getDatesByLetter(ideeen: DateIdee[], letter: string): DateIdee[] {
  return ideeen.filter((d) => d.abc_letter === letter);
}

export function getDatesByStad(ideeen: DateIdee[], stad: string): DateIdee[] {
  return ideeen.filter((d) => d.steden?.includes(stad));
}

export function filterDates(ideeen: DateIdee[], filters: {
  sfeer?: string[];
  budget?: string;
  locatie?: string;
  tijdstip?: string;
  duur?: string;
}): DateIdee[] {
  return ideeen.filter((idee) => {
    if (filters.sfeer && filters.sfeer.length > 0) {
      if (!filters.sfeer.some((s) => idee.sfeer.includes(s))) return false;
    }
    if (filters.budget && filters.budget !== "Maakt niet uit" && idee.budget !== filters.budget) return false;
    if (filters.locatie && filters.locatie !== "Maakt niet uit" && idee.locatie !== filters.locatie) return false;
    if (filters.tijdstip && filters.tijdstip !== "Maakt niet uit" && idee.tijdstip !== filters.tijdstip) return false;
    if (filters.duur && filters.duur !== "Maakt niet uit" && idee.duur !== filters.duur) return false;
    return true;
  });
}
// ============================================
// MYSTERY TYPES
// ============================================
export interface Mystery {
  id: string;
  slug: string;
  titel: string;
  ondertitel: string;
  beschrijving: string;
  speelduur: string;
  moeilijkheid: string;
  spelers: string;
  aantal_rondes: number;
  prijs: number;
}

export interface MysteryVerdachte {
  id: string;
  mystery_id: string;
  naam: string;
  leeftijd: number;
  app: string;
  status: string;
  status_emoji: string;
  bio: string;
  interesses: string[];
  geheim: string;
  foto_beschrijving: string;
  volgorde: number;
}

export interface MysteryRonde {
  id: string;
  mystery_id: string;
  ronde_nummer: number;
  titel: string;
  emoji: string;
  intro_tekst: string;
  outro_tekst: string;
}

export interface MysteryAanwijzing {
  id: string;
  ronde_id: string;
  mystery_id: string;
  verdachte_id: string | null;
  type: string;
  titel: string;
  inhoud: any;
  is_belangrijk: boolean;
  volgorde: number;
}

export interface MysteryOplossing {
  id: string;
  mystery_id: string;
  dader_id: string;
  motief: string;
  wat_er_gebeurde: string;
  epiloog: string;
}

// ============================================
// MYSTERY HOOKS
// ============================================
export function useMystery(slug: string) {
  const [mystery, setMystery] = useState<Mystery | null>(null);
  const [verdachten, setVerdachten] = useState<MysteryVerdachte[]>([]);
  const [rondes, setRondes] = useState<MysteryRonde[]>([]);
  const [aanwijzingen, setAanwijzingen] = useState<MysteryAanwijzing[]>([]);
  const [oplossing, setOplossing] = useState<MysteryOplossing | null>(null);
  const [laden, setLaden] = useState(true);

  useEffect(() => {
    async function fetchMystery() {
      setLaden(true);

      const { data: mysteryData } = await supabase
        .from("mysteries")
        .select("*")
        .eq("slug", slug)
        .single();

      if (!mysteryData) {
        setLaden(false);
        return;
      }

      setMystery(mysteryData);

      const [verdachtenRes, rondesRes, aanwijzingenRes, oplossingRes] = await Promise.all([
        supabase
          .from("mystery_verdachten")
          .select("*")
          .eq("mystery_id", mysteryData.id)
          .order("volgorde"),
        supabase
          .from("mystery_rondes")
          .select("*")
          .eq("mystery_id", mysteryData.id)
          .order("ronde_nummer"),
        supabase
          .from("mystery_aanwijzingen")
          .select("*")
          .eq("mystery_id", mysteryData.id)
          .order("volgorde"),
        supabase
          .from("mystery_oplossing")
          .select("*")
          .eq("mystery_id", mysteryData.id)
          .single(),
      ]);

      setVerdachten(verdachtenRes.data || []);
      setRondes(rondesRes.data || []);
      setAanwijzingen(aanwijzingenRes.data || []);
      setOplossing(oplossingRes.data || null);
      setLaden(false);
    }

    fetchMystery();
  }, [slug]);
async function fetchMystery() {
  setLaden(true);

  const { data: mysteryData, error: mysteryError } = await supabase
    .from("mysteries")
    .select("*")
    .eq("slug", slug)
    .single();

  console.log("Mystery:", mysteryData, "Error:", mysteryError);

  if (!mysteryData) {
    setLaden(false);
    return;
  }

  setMystery(mysteryData);

  const [verdachtenRes, rondesRes, aanwijzingenRes, oplossingRes] = await Promise.all([
    supabase.from("mystery_verdachten").select("*").eq("mystery_id", mysteryData.id).order("volgorde"),
    supabase.from("mystery_rondes").select("*").eq("mystery_id", mysteryData.id).order("ronde_nummer"),
    supabase.from("mystery_aanwijzingen").select("*").eq("mystery_id", mysteryData.id).order("volgorde"),
    supabase.from("mystery_oplossing").select("*").eq("mystery_id", mysteryData.id).single(),
  ]);

  console.log("Verdachten:", verdachtenRes.data, verdachtenRes.error);
  console.log("Rondes:", rondesRes.data, rondesRes.error);
  console.log("Aanwijzingen:", aanwijzingenRes.data, aanwijzingenRes.error);

  setVerdachten(verdachtenRes.data || []);
  setRondes(rondesRes.data || []);
  setAanwijzingen(aanwijzingenRes.data || []);
  setOplossing(oplossingRes.data || null);
  setLaden(false);
}


  function getAanwijzingenVoorRonde(rondeId: string) {
    return aanwijzingen.filter((a) => a.ronde_id === rondeId);
  }

  function getVerdachte(id: string) {
    return verdachten.find((v) => v.id === id) || null;
  }

  return {
    mystery,
    verdachten,
    rondes,
    aanwijzingen,
    oplossing,
    laden,
    getAanwijzingenVoorRonde,
    getVerdachte,
  };
}
export interface Locatie {
  id: string;
  naam: string;
  beschrijving: string;
  stad_id: string;
  categorie: string;
  adres: string;
  website: string | null;
  telefoon: string | null;
  prijs_niveau: string;
  rating: number;
  foto_url: string | null;
  tags: string[];
  openingstijden: any;
  affiliate_link: string | null;
  actief: boolean;
  volgorde: number;
}

export function useLocaties(stadId?: string) {
  const [locaties, setLocaties] = useState<Locatie[]>([]);
  const [laden, setLaden] = useState(true);

  useEffect(() => {
    const fetchLocaties = async () => {
      let query = supabase
        .from("locaties")
        .select("*")
        .eq("actief", true)
        .order("volgorde")
        .order("rating", { ascending: false });

      if (stadId) {
        query = query.eq("stad_id", stadId);
      }

      const { data } = await query;
      if (data) setLocaties(data);
      setLaden(false);
    };
    fetchLocaties();
  }, [stadId]);

  return { locaties, laden };
}

export function getLocatieCategorieen(locaties: Locatie[]): string[] {
  return [...new Set(locaties.map((l) => l.categorie))].sort();
}

export function filterLocaties(locaties: Locatie[], filters: {
  categorie?: string;
  prijs_niveau?: string;
  zoekterm?: string;
}): Locatie[] {
  return locaties.filter((loc) => {
    if (filters.categorie && filters.categorie !== "Alles" && loc.categorie !== filters.categorie) return false;
    if (filters.prijs_niveau && filters.prijs_niveau !== "Alles" && loc.prijs_niveau !== filters.prijs_niveau) return false;
    if (filters.zoekterm) {
      const zoek = filters.zoekterm.toLowerCase();
      if (!loc.naam.toLowerCase().includes(zoek) && !loc.beschrijving?.toLowerCase().includes(zoek) && !loc.tags.some(t => t.toLowerCase().includes(zoek))) return false;
    }
    return true;
  });
}
