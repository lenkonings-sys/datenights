"use client";

import { useState } from "react";
import {
  Heart,
  Sparkles,
  MapPin,
  Shuffle,
  Clock,
  Wallet,
  ArrowRight,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/navbar";
import { useDateIdeeen, getAbcLetters, getDatesByLetter } from "@/lib/useData2";
import { getIcon } from "@/lib/icons";
import { useAuth } from "@/lib/useAuth";
import { useFavorieten } from "@/lib/useFavorieten";
import FavorietKnop from "@/components/FavorietKnop";


// ============================================
// ABC DATE PAGINA — SUPABASE VERSIE
// ============================================
function AbcDates() {
  const { ideeen, laden } = useDateIdeeen();
  const letters = getAbcLetters(ideeen);
  const [activeLetter, setActiveLetter] = useState<string | null>(null);
  const alfabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const { user, isIngelogd } = useAuth();
const { isFavoriet, toggleFavoriet } = useFavorieten(user?.id);


  if (laden) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-10 h-10 text-coral-500 animate-spin mx-auto mb-4" />
          <p className="text-navy-500/60 font-medium">Date ideeën laden...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-navy-500 mb-3">ABC Date Ideeën</h1>
          <p className="text-navy-500/60 max-w-lg mx-auto">Van A tot Z inspiratie voor jullie volgende date. Klik op een letter of scroll door alle ideeën!</p>
        </div>

        {/* Letter navigatie */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          <button onClick={() => setActiveLetter(null)}
            className={`w-10 h-10 rounded-full font-bold text-sm transition-all ${activeLetter === null ? "bg-coral-500 text-white scale-110" : "bg-white text-navy-500/70 hover:bg-coral-50 hover:text-coral-500"}`}>
            Alle
          </button>
          {alfabet.map((letter) => {
            const heeftDates = letters.includes(letter);
            return (
              <button key={letter} onClick={() => heeftDates && setActiveLetter(letter)} disabled={!heeftDates}
                className={`w-10 h-10 rounded-full font-bold text-sm transition-all ${
                  activeLetter === letter
                    ? "bg-coral-500 text-white scale-110"
                    : heeftDates
                    ? "bg-white text-navy-500/70 hover:bg-coral-50 hover:text-coral-500"
                    : "bg-gray-100 text-gray-300 cursor-not-allowed"
                }`}>
                {letter}
              </button>
            );
          })}
        </div>

        {/* Date ideeën per letter */}
        <div className="space-y-12">
          {(activeLetter ? [activeLetter] : letters).map((letter) => {
            const dates = getDatesByLetter(ideeen, letter);
            if (dates.length === 0) return null;

            return (
              <div key={letter} id={`letter-${letter}`}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-coral-500 to-coral-600 rounded-2xl flex items-center justify-center">
                    <span className="text-2xl font-display font-bold text-white">{letter}</span>
                  </div>
                  <div>
                    <h2 className="text-xl font-display font-bold text-navy-500">
                      {letter} — {dates.length} {dates.length === 1 ? "idee" : "ideeën"}
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {dates.map((date) => {
                    const IconComponent = getIcon(date.icon);
                    return (
                      <div key={date.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-coral-100 transition-all group">
  <div className="flex items-start gap-4">
  <div className="w-12 h-12 bg-coral-50 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
    <IconComponent className="w-6 h-6 text-coral-500" />
  </div>
  <div className="flex-1">
    <div className="flex items-start justify-between mb-1">
      <h3 className="font-display font-bold text-navy-500">{date.naam}</h3>
      <FavorietKnop
        dateIdeeId={date.id}
        isFavoriet={isFavoriet(date.id)}
        isIngelogd={isIngelogd}
        onToggle={toggleFavoriet}
      />
    </div>
                            <p className="text-sm text-navy-500/60 mb-3">{date.beschrijving}</p>

                            <div className="flex flex-wrap gap-2 mb-3">
                              {date.sfeer.map((s) => (
                                <span key={s} className="bg-coral-50 text-coral-500 px-2 py-0.5 rounded-full text-xs font-medium">{s}</span>
                              ))}
                            </div>

                            <div className="flex items-center gap-4 text-xs text-navy-500/50">
                              <span className="flex items-center gap-1">
                                <Wallet className="w-3 h-3" /> {date.budget}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" /> {date.duur}
                              </span>
                              <span className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" /> {date.locatie}
                              </span>
                            </div>

                            {date.shop_link && (
                              <Link href={date.shop_link} className="inline-flex items-center gap-1 text-coral-500 text-sm font-medium mt-3 hover:gap-2 transition-all">
                                Bestel in shop <ArrowRight className="w-4 h-4" />
                              </Link>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Totaal teller */}
        <div className="text-center mt-16 bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <Heart className="w-8 h-8 text-coral-500 fill-coral-500 mx-auto mb-3" />
          <h3 className="text-2xl font-display font-bold text-navy-500 mb-2">
            {ideeen.length} date ideeën en groeiende!
          </h3>
          <p className="text-navy-500/60 mb-6">We voegen regelmatig nieuwe ideeën toe. Heb jij een goed idee?</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/generator" className="bg-coral-500 text-white px-6 py-3 rounded-full font-medium hover:bg-coral-600 transition-colors flex items-center justify-center gap-2">
              <Shuffle className="w-5 h-5" /> Probeer de Generator
            </Link>
            <Link href="/roulette" className="border-2 border-navy-200 text-navy-500 px-6 py-3 rounded-full font-medium hover:bg-navy-50 transition-colors flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5" /> Date Roulette
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================
// MAIN PAGE
// ============================================
export default function AbcPage() {
  return (
    <main className="bg-warmwit min-h-screen">
      <Navbar />
      <AbcDates />
    </main>
  );
}
