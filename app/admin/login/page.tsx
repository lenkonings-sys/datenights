"use client";

import { useState } from "react";
import { Heart, Lock, Mail, ArrowRight, AlertCircle } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [wachtwoord, setWachtwoord] = useState("");
  const [laden, setLaden] = useState(false);
  const [fout, setFout] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLaden(true);
    setFout("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password: wachtwoord,
    });

    if (error) {
      setFout("Onjuiste inloggegevens. Probeer het opnieuw.");
      setLaden(false);
      return;
    }

    // Check of gebruiker admin is
    const { data } = await supabase
      .from("admin_users")
      .select("id")
      .eq("email", email)
      .single();

    if (!data) {
      setFout("Je hebt geen admin rechten.");
      await supabase.auth.signOut();
      setLaden(false);
      return;
    }

    router.push("/admin");
  };

  return (
    <main className="min-h-screen bg-navy-500 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-coral-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Heart className="w-8 h-8 text-coral-500 fill-coral-500" />
          </div>
          <h1 className="text-2xl font-display font-bold text-navy-500">DateNights Admin</h1>
          <p className="text-navy-500/60 text-sm mt-1">Log in om het dashboard te openen</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          {fout && (
            <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              {fout}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-navy-500 mb-1">E-mail</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-500/30" />
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@email.com" required
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-coral-500 text-sm" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-navy-500 mb-1">Wachtwoord</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-500/30" />
              <input type="password" value={wachtwoord} onChange={(e) => setWachtwoord(e.target.value)}
                placeholder="••••••••" required
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-coral-500 text-sm" />
            </div>
          </div>

          <button type="submit" disabled={laden}
            className="w-full bg-coral-500 text-white py-3 rounded-xl font-medium hover:bg-coral-600 transition-colors flex items-center justify-center gap-2 disabled:opacity-50">
            {laden ? "Inloggen..." : <><ArrowRight className="w-5 h-5" /> Inloggen</>}
          </button>
        </form>
      </div>
    </main>
  );
}
