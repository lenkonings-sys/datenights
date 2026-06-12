"use client";

import { useState } from "react";
import { Heart, Mail, Lock, User, ArrowRight, AlertCircle } from "lucide-react";
import { useAuth } from "@/lib/useAuth";
import { useRouter } from "next/navigation";
import Navbar from "@/components/navbar";

export default function LoginPage() {
  const [modus, setModus] = useState<"login" | "registreer">("login");
  const [email, setEmail] = useState("");
  const [wachtwoord, setWachtwoord] = useState("");
  const [naam, setNaam] = useState("");
  const [laden, setLaden] = useState(false);
  const [fout, setFout] = useState("");
  const [succes, setSucces] = useState("");
  const { login, registreer } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLaden(true);
    setFout("");
    setSucces("");

    if (modus === "login") {
      const { error } = await login(email, wachtwoord);
      if (error) {
        setFout("Onjuiste inloggegevens. Probeer het opnieuw.");
      } else {
        router.push("/favorieten");
      }
    } else {
      if (!naam.trim()) {
        setFout("Vul je naam in.");
        setLaden(false);
        return;
      }
      const { error } = await registreer(email, wachtwoord, naam);
      if (error) {
        setFout(error);
      } else {
        setSucces("Account aangemaakt! Check je email om je account te bevestigen.");
      }
    }

    setLaden(false);
  };

  return (
    <main className="bg-warmwit min-h-screen">
      <Navbar />
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md border border-gray-100">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-coral-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-coral-500 fill-coral-500" />
            </div>
            <h1 className="text-2xl font-display font-bold text-navy-500">
              {modus === "login" ? "Welkom terug!" : "Account aanmaken"}
            </h1>
            <p className="text-navy-500/60 text-sm mt-1">
              {modus === "login"
                ? "Log in om je favoriete dates te bekijken"
                : "Maak een account aan en sla je favoriete dates op"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {fout && (
              <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                {fout}
              </div>
            )}

            {succes && (
              <div className="bg-green-50 text-green-600 px-4 py-3 rounded-xl text-sm flex items-center gap-2">
                <Heart className="w-4 h-4 flex-shrink-0" />
                {succes}
              </div>
            )}

            {modus === "registreer" && (
              <div>
                <label className="block text-sm font-medium text-navy-500 mb-1">Naam</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-500/30" />
                  <input type="text" value={naam} onChange={(e) => setNaam(e.target.value)}
                    placeholder="Jouw naam" required
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-coral-500 text-sm" />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">E-mail</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-500/30" />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                  placeholder="jouw@email.nl" required
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-coral-500 text-sm" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-navy-500 mb-1">Wachtwoord</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-500/30" />
                <input type="password" value={wachtwoord} onChange={(e) => setWachtwoord(e.target.value)}
                  placeholder="••••••••" required minLength={6}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-coral-500 text-sm" />
              </div>
            </div>

            <button type="submit" disabled={laden}
              className="w-full bg-coral-500 text-white py-3 rounded-xl font-medium hover:bg-coral-600 transition-colors flex items-center justify-center gap-2 disabled:opacity-50">
              {laden ? "Even geduld..." : (
                <>
                  <ArrowRight className="w-5 h-5" />
                  {modus === "login" ? "Inloggen" : "Account aanmaken"}
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => { setModus(modus === "login" ? "registreer" : "login"); setFout(""); setSucces(""); }}
              className="text-sm text-navy-500/60 hover:text-coral-500 transition-colors"
            >
              {modus === "login"
                ? "Nog geen account? Registreer hier"
                : "Al een account? Log hier in"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
