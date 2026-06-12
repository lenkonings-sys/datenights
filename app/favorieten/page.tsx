"use client";

import { useState, useEffect } from "react";
import {
  Heart, Loader2, MapPin, Clock, Wallet, Shuffle, LogOut, User, Trash2,
} from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/navbar";
import { useAuth } from "@/lib/useAuth";
import { useFavorieten } from "@/lib/useFavorieten";
import { useDateIdeeen } from "@/lib/useData2";
import { getIcon } from "@/lib/icons";
import { useRouter } from "next/navigation";

export default function FavorietenPage() {
  const { user, profiel, laden: authLaden, isIngelogd, uitloggen, updateProfiel } = useAuth();
  const { favorieten, toggleFavoriet } = useFavorieten(user?.id);
  const { ideeen, laden: ideeenLaden } = useDateIdeeen();
  const [bewerkNaam, setBewerkNaam] = useState(false);
  const [naam, setNaam] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (!authLaden && !isIngelogd) {
      router.push("/login");
    }
  }, [authLaden, isIngelogd]);

  useEffect(() => {
    if (profiel?.naam) setNaam(profiel.naam);
  }, [profiel]);

  if (authLaden || ideeenLaden) {
    return (
      <main className="bg-warmwit min-h-screen">
        <Navbar />
        <div className="min-h-screen pt-24 flex items-center justify-center">
          <Loader2 className="w-10 h-10 text-coral-500 animate-spin" />
        </div>
      </main>
    );
  }

  if (!isIngelogd) return null;

  const favorieteIdeeen = ideeen.filter((idee) => favorieten.includes(idee.id));

  const handleNaamOpslaan = async () => {
    await updateProfiel({ naam });
    setBewerkNaam(false);
  };

  return (
    <main className="bg-warmwit min-h-screen">
      <Navbar />
      <div className="min-h-screen pt-24 pb-16 px-4">
        <div className="max-w-5xl mx-auto">

          {/* Profiel header */}
          <div className="bg-gradient-to-br from-navy-500 to-navy-600 rounded-2xl p-8 mb-8 text-center">
            <div className="w-20 h-20 bg-coral-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="w-10 h-10 text-white" />
            </div>

            {bewerkNaam ? (
              <div className="flex items-center justify-center gap-2 mb-2">
                <input type="text" value={naam} onChange={(e) => setNaam(e.target.value)}
                  className="px-3 py-1 rounded-lg text-navy-500 text-center font-display font-bold text-xl"
                  onKeyDown={(e) => e.key === "Enter" && handleNaamOpslaan()} />
                <button onClick={handleNaamOpslaan}
                  className="bg-coral-500 text-white px-3 py-1 rounded-lg text-sm font-medium hover:bg-coral-600">
                  Opslaan
                </button>
              </div>
            ) : (
              <h1 className="text-2xl font-display font-bold text-white mb-1 cursor-pointer hover:text-coral-300"
                onClick={() => setBewerkNaam(true)}>
                {profiel?.naam || "Klik om je naam in te stellen"}
              </h1>
            )}

            <p className="text-white/60 text-sm">{profiel?.email}</p>

            <div className="flex items-center justify-center gap-4 mt-4">
              <div className="bg-white/10 px-4 py-2 rounded-full">
                <span className="text-white text-sm">
                  <Heart className="w-4 h-4 inline mr-1 fill-coral-400 text-coral-400" />
                  {favorieteIdeeen.length} favorieten
                </span>
              </div>
              <button onClick={async () => { await uitloggen(); router.push("/"); }}
                className="bg-white/10 px-4 py-2 rounded-full text-white/60 text-sm hover:text-white hover:bg-white/20 transition-colors flex items-center gap-1">
                <LogOut className="w-4 h-4" /> Uitloggen
              </button>
            </div>
          </div>

          {/* Favorieten lijst */}
          {favorieteIdeeen.length > 0 ? (
            <>
              <h2 className="text-xl font-display font-bold text-navy-500 mb-6">
                Jouw opgeslagen dates
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favorieteIdeeen.map((date) => {
                  const IconComponent = getIcon(date.icon);
                  return (
                    <div key={date.id}
                      className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg hover:border-coral-100 transition-all group">
                      <div className="bg-gradient-to-br from-navy-500 to-navy-600 p-6 text-center relative">
                        <button onClick={() => toggleFavoriet(date.id)}
                          className="absolute top-3 right-3 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                          <Trash2 className="w-4 h-4 text-white/80" />
                        </button>
                        <IconComponent className="w-10 h-10 text-coral-400 mx-auto mb-2" />
                        <h3 className="font-display font-bold text-white">{date.naam}</h3>
                      </div>
                      <div className="p-5">
                        <p className="text-sm text-navy-500/60 mb-4">{date.beschrijving}</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {date.sfeer.map((s) => (
                            <span key={s} className="bg-coral-50 text-coral-500 px-2 py-0.5 rounded-full text-xs font-medium">{s}</span>
                          ))}
                        </div>
                        <div className="flex items-center justify-between text-xs text-navy-500/50">
                          <span className="flex items-center gap-1"><Wallet className="w-3 h-3" /> {date.budget}</span>
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {date.duur}</span>
                          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {date.locatie}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="text-center py-16">
              <Heart className="w-16 h-16 text-navy-500/10 mx-auto mb-4" />
              <h2 className="text-2xl font-display font-bold text-navy-500 mb-2">
                Nog geen favorieten
              </h2>
              <p className="text-navy-500/60 mb-8 max-w-md mx-auto">
                Klik op het hartje bij een date idee om hem hier op te slaan. Zo heb je altijd inspiratie bij de hand!
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/abc"
                  className="bg-coral-500 text-white px-6 py-3 rounded-full font-medium hover:bg-coral-600 transition-colors flex items-center justify-center gap-2">
                  <Heart className="w-5 h-5" /> Bekijk date ideeën
                </Link>
                <Link href="/generator"
                  className="border-2 border-navy-200 text-navy-500 px-6 py-3 rounded-full font-medium hover:bg-navy-50 transition-colors flex items-center justify-center gap-2">
                  <Shuffle className="w-5 h-5" /> Probeer de Generator
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
