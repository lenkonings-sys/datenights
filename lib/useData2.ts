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
      const { data } = await supabase
        .from("date_ideeen")
        .select("*")
        .eq("actief", true)
        .order("abc_letter")
        .order("naam");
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
      const { data } = await supabase
        .from("producten")
        .select("*")
        .eq("actief", true)
        .order("volgorde");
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
