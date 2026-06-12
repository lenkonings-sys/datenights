import { useState, useEffect } from "react";
import { supabase } from "./supabase";
import type { User } from "@supabase/supabase-js";

interface Profiel {
  id: string;
  naam: string | null;
  email: string;
  stad: string | null;
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [profiel, setProfiel] = useState<Profiel | null>(null);
  const [laden, setLaden] = useState(true);

  useEffect(() => {
    // Huidige sessie ophalen
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      if (user) await fetchProfiel(user.id);
      setLaden(false);
    };
    getUser();

    // Luister naar auth veranderingen
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      if (currentUser) {
        await fetchProfiel(currentUser.id);
      } else {
        setProfiel(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchProfiel = async (userId: string) => {
    const { data } = await supabase
      .from("profielen")
      .select("*")
      .eq("id", userId)
      .single();
    if (data) setProfiel(data);
  };

  const registreer = async (email: string, wachtwoord: string, naam: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password: wachtwoord,
    });
    if (error) return { error: error.message };

    // Naam opslaan in profiel
    if (data.user) {
      await supabase
        .from("profielen")
        .update({ naam })
        .eq("id", data.user.id);
    }

    return { error: null };
  };

  const login = async (email: string, wachtwoord: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password: wachtwoord,
    });
    if (error) return { error: error.message };
    return { error: null };
  };

  const uitloggen = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setProfiel(null);
  };

  const updateProfiel = async (updates: { naam?: string; stad?: string }) => {
    if (!user) return;
    await supabase
      .from("profielen")
      .update(updates)
      .eq("id", user.id);
    await fetchProfiel(user.id);
  };

  return {
    user,
    profiel,
    laden,
    isIngelogd: !!user,
    registreer,
    login,
    uitloggen,
    updateProfiel,
  };
}
