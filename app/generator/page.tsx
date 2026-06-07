"use client";

import { useState } from "react";
import {
  Heart, Sparkles, ArrowRight, ArrowLeft, RefreshCw, MapPin,
  Clock, Wallet, Sun, Moon, Cloud, Home, TreePine, Dumbbell,
  Palette, ShoppingBag, Check,
} from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/navbar";
import { useDateIdeeen, filterDates, type DateIdee } from "@/lib/useData2";
import { getIcon } from "@/lib/icons";

// ============================================
// TYPES
// ============================================
type Sfeer = "Romantisch" | "Spannend" | "Creatief" | "Actief" | "Ontspannen" | "Rustig";
type Budget = "Gratis" | "€0-25" | "€25-50" | "€50-100" | "Maakt niet uit";
type Locatie = "Binnen" | "Buiten" | "Maakt niet uit";
type Tijdstip = "Overdag" | "Avond" | "Maakt niet uit";
type Duur = "1-2 uur" | "2-3 uur" | "Halve dag" | "Maakt niet uit";

interface Voorkeuren {
  sfeer: Sfeer[];
  budget: Budget;
  locatie: Locatie;
  tijdstip: Tijdstip;
  duur: Duur;
}

// ============================================
// DATE GENERATOR
// ============================================
function DateGenerator() {
  const { ideeen, laden } = useDateIdeeen();
  const [stap, setStap] = useState(0);
  const [voorkeuren, setVoorkeuren] = useState<Voorkeuren>({
    sfeer: [], budget: "Maakt niet uit", locatie: "Maakt niet uit", tijdstip: "Maakt niet uit", duur: "Maakt niet uit",
  });
  const [resultaat, setResultaat] = useState<DateIdee | null>(null);
  const [animatie, setAnimatie] = useState(false);

  const sfeerOpties: { naam: Sfeer; icon: typeof Heart }[] = [
    { naam: "Romantisch", icon: Heart }, { naam: "Spannend", icon: Sparkles },
    { naam: "Creatief", icon: Palette }, { naam: "Actief", icon: Dumbbell },
    { naam: "Ontspannen", icon: Cloud }, { naam: "Rustig", icon: Moon },
  ];
  const budgetOpties: Budget[] = ["Gratis", "€0-25", "€25-50", "€50-100", "Maakt niet uit"];
  const locatieOpties: { naam: Locatie; icon: typeof Home }[] = [
    { naam: "Binnen", icon: Home }, { naam: "Buiten", icon: TreePine }, { naam: "Maakt niet uit", icon: Sparkles },
  ];
  const tijdstipOpties: { naam: Tijdstip; icon: typeof Sun }[] = [
    { naam: "Overdag", icon: Sun }, { naam: "Avond", icon: Moon }, { naam: "Maakt niet uit", icon: Clock },
  ];
  const duurOpties: Duur[] = ["1-2 uur", "2-3 uur", "Halve dag", "Maakt niet uit"];

  const toggleSfeer = (sfeer: Sfeer) => {
    setVoorkeuren((prev) => ({
      ...prev,
      sfeer: prev.sfeer.includes(sfeer) ? prev.sfeer.filter((s) => s !== sfeer) : [...prev.sfeer, sfeer],
    }));
  };

  const genereerDate = () => {
    setAnimatie(true);
    let gefilterd = filterDates(ideeen, {
      sfeer: voorkeuren.sfeer.length > 0 ? voorkeuren.sfeer : undefined,
      budget: voorkeuren.budget, locatie: voorkeuren.locatie,
      tijdstip: voorkeuren.tijdstip, duur: voorkeuren.duur,
    });
    if (gefilterd.length === 0) gefilterd = [...ideeen];
    const random = gefilterd[Math.floor(Math.random() * gefilterd.length)];
    setTimeout(() => { setResultaat(random); setAnimatie(false); setStap(5); }, 2000);
  };

  const reset = () => {
    setStap(0); setResultaat(null);
    setVoorkeuren({ sfeer: [], budget: "Maakt niet uit", locatie: "Maakt niet uit", tijdstip: "Maakt niet uit", duur: "Maakt niet uit" });
  };

  if (laden) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Heart className="w-12 h-12 text-coral-500 animate-pulse" />
      </div>
    );
  }

  const stappen = [
    { titel: "Welke sfeer?", subtitel: "Kies één of meerdere sferen" },
    { titel: "Wat is jullie budget?", subtitel: "Per persoon" },
    { titel: "Binnen of buiten?", subtitel: "Waar voelen jullie je het best?" },
    { titel: "Wanneer?", subtitel: "Overdag of 's avonds?" },
    { titel: "Hoeveel tijd hebben jullie?", subtitel: "Hoe lang mag de date duren?" },
  ];

  const ResultaatIcon = resultaat ? getIcon(resultaat.icon) : Sparkles;

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-navy-500 mb-3">Date Generator</h1>
          <p className="text-navy-500/60">Beantwoord een paar vragen en wij vinden het perfecte date-idee voor jullie!</p>
        </div>

        {stap < 5 && !animatie && (
          <div className="mb-10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-navy-500/60">Stap {stap + 1} van 5</span>
              <span className="text-sm text-navy-500/60">{Math.round(((stap + 1) / 5) * 100)}%</span>
            </div>
            <div className="h-2 bg-navy-50 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-coral-500 to-coral-400 rounded-full transition-all duration-500" style={{ width: `${((stap + 1) / 5) * 100}%` }} />
            </div>
          </div>
        )}

        {/* Stap 0: Sfeer */}
        {stap === 0 && (
          <div>
            <h2 className="text-2xl font-display font-bold text-navy-500 mb-2">{stappen[0].titel}</h2>
            <p className="text-navy-500/60 mb-8">{stappen[0].subtitel}</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10">
              {sfeerOpties.map((optie) => {
                const selected = voorkeuren.sfeer.includes(optie.naam);
                return (
                  <button key={optie.naam} onClick={() => toggleSfeer(optie.naam)}
                    className={`p-6 rounded-2xl border-2 transition-all duration-200 flex flex-col items-center gap-3 ${selected ? "border-coral-500 bg-coral-50 shadow-md scale-105" : "border-gray-200 bg-white hover:border-coral-200"}`}>
                    <optie.icon className={`w-8 h-8 ${selected ? "text-coral-500" : "text-navy-500/40"}`} />
                    <span className={`font-medium ${selected ? "text-coral-500" : "text-navy-500/70"}`}>{optie.naam}</span>
                    {selected && <Check className="w-5 h-5 text-coral-500" />}
                  </button>
                );
              })}
            </div>
            <div className="flex justify-end">
              <button onClick={() => setStap(1)} className="bg-coral-500 text-white px-8 py-3 rounded-full font-medium hover:bg-coral-600 transition-colors flex items-center gap-2">
                Volgende <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* Stap 1: Budget */}
        {stap === 1 && (
          <div>
            <h2 className="text-2xl font-display font-bold text-navy-500 mb-2">{stappen[1].titel}</h2>
            <p className="text-navy-500/60 mb-8">{stappen[1].subtitel}</p>
            <div className="space-y-3 mb-10">
              {budgetOpties.map((optie) => (
                <button key={optie} onClick={() => setVoorkeuren((prev) => ({ ...prev, budget: optie }))}
                  className={`w-full p-4 rounded-xl border-2 transition-all text-left flex items-center justify-between ${voorkeuren.budget === optie ? "border-coral-500 bg-coral-50 shadow-md" : "border-gray-200 bg-white hover:border-coral-200"}`}>
                  <div className="flex items-center gap-3">
                    <Wallet className={`w-5 h-5 ${voorkeuren.budget === optie ? "text-coral-500" : "text-navy-500/40"}`} />
                    <span className={`font-medium ${voorkeuren.budget === optie ? "text-coral-500" : "text-navy-500/70"}`}>{optie}</span>
                  </div>
                  {voorkeuren.budget === optie && <Check className="w-5 h-5 text-coral-500" />}
                </button>
              ))}
            </div>
            <div className="flex justify-between">
              <button onClick={() => setStap(0)} className="text-navy-500/60 px-6 py-3 rounded-full font-medium hover:text-navy-500 flex items-center gap-2"><ArrowLeft className="w-5 h-5" /> Terug</button>
              <button onClick={() => setStap(2)} className="bg-coral-500 text-white px-8 py-3 rounded-full font-medium hover:bg-coral-600 flex items-center gap-2">Volgende <ArrowRight className="w-5 h-5" /></button>
            </div>
          </div>
        )}

        {/* Stap 2: Locatie */}
        {stap === 2 && (
          <div>
            <h2 className="text-2xl font-display font-bold text-navy-500 mb-2">{stappen[2].titel}</h2>
            <p className="text-navy-500/60 mb-8">{stappen[2].subtitel}</p>
            <div className="grid grid-cols-3 gap-4 mb-10">
              {locatieOpties.map((optie) => (
                <button key={optie.naam} onClick={() => setVoorkeuren((prev) => ({ ...prev, locatie: optie.naam }))}
                  className={`p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${voorkeuren.locatie === optie.naam ? "border-coral-500 bg-coral-50 shadow-md scale-105" : "border-gray-200 bg-white hover:border-coral-200"}`}>
                  <optie.icon className={`w-8 h-8 ${voorkeuren.locatie === optie.naam ? "text-coral-500" : "text-navy-500/40"}`} />
                  <span className={`font-medium text-sm ${voorkeuren.locatie === optie.naam ? "text-coral-500" : "text-navy-500/70"}`}>{optie.naam}</span>
                </button>
              ))}
            </div>
            <div className="flex justify-between">
              <button onClick={() => setStap(1)} className="text-navy-500/60 px-6 py-3 rounded-full font-medium hover:text-navy-500 flex items-center gap-2"><ArrowLeft className="w-5 h-5" /> Terug</button>
              <button onClick={() => setStap(3)} className="bg-coral-500 text-white px-8 py-3 rounded-full font-medium hover:bg-coral-600 flex items-center gap-2">Volgende <ArrowRight className="w-5 h-5" /></button>
            </div>
          </div>
        )}

        {/* Stap 3: Tijdstip */}
        {stap === 3 && (
          <div>
            <h2 className="text-2xl font-display font-bold text-navy-500 mb-2">{stappen[3].titel}</h2>
            <p className="text-navy-500/60 mb-8">{stappen[3].subtitel}</p>
            <div className="grid grid-cols-3 gap-4 mb-10">
              {tijdstipOpties.map((optie) => (
                <button key={optie.naam} onClick={() => setVoorkeuren((prev) => ({ ...prev, tijdstip: optie.naam }))}
                  className={`p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${voorkeuren.tijdstip === optie.naam ? "border-coral-500 bg-coral-50 shadow-md scale-105" : "border-gray-200 bg-white hover:border-coral-200"}`}>
                  <optie.icon className={`w-8 h-8 ${voorkeuren.tijdstip === optie.naam ? "text-coral-500" : "text-navy-500/40"}`} />
                  <span className={`font-medium text-sm ${voorkeuren.tijdstip === optie.naam ? "text-coral-500" : "text-navy-500/70"}`}>{optie.naam}</span>
                </button>
              ))}
            </div>
            <div className="flex justify-between">
              <button onClick={() => setStap(2)} className="text-navy-500/60 px-6 py-3 rounded-full font-medium hover:text-navy-500 flex items-center gap-2"><ArrowLeft className="w-5 h-5" /> Terug</button>
              <button onClick={() => setStap(4)} className="bg-coral-500 text-white px-8 py-3 rounded-full font-medium hover:bg-coral-600 flex items-center gap-2">Volgende <ArrowRight className="w-5 h-5" /></button>
            </div>
          </div>
        )}

        {/* Stap 4: Duur */}
        {stap === 4 && (
          <div>
            <h2 className="text-2xl font-display font-bold text-navy-500 mb-2">{stappen[4].titel}</h2>
            <p className="text-navy-500/60 mb-8">{stappen[4].subtitel}</p>
            <div className="space-y-3 mb-10">
              {duurOpties.map((optie) => (
                <button key={optie} onClick={() => setVoorkeuren((prev) => ({ ...prev, duur: optie }))}
                  className={`w-full p-4 rounded-xl border-2 transition-all text-left flex items-center justify-between ${voorkeuren.duur === optie ? "border-coral-500 bg-coral-50 shadow-md" : "border-gray-200 bg-white hover:border-coral-200"}`}>
                  <div className="flex items-center gap-3">
                    <Clock className={`w-5 h-5 ${voorkeuren.duur === optie ? "text-coral-500" : "text-navy-500/40"}`} />
                    <span className={`font-medium ${voorkeuren.duur === optie ? "text-coral-500" : "text-navy-500/70"}`}>{optie}</span>
                  </div>
                  {voorkeuren.duur === optie && <Check className="w-5 h-5 text-coral-500" />}
                </button>
              ))}
            </div>
            <div className="flex justify-between">
              <button onClick={() => setStap(3)} className="text-navy-500/60 px-6 py-3 rounded-full font-medium hover:text-navy-500 flex items-center gap-2"><ArrowLeft className="w-5 h-5" /> Terug</button>
              <button onClick={genereerDate} className="bg-coral-500 text-white px-8 py-3 rounded-full font-medium hover:bg-coral-600 flex items-center gap-2">
                <Sparkles className="w-5 h-5" /> Genereer mijn date!
              </button>
            </div>
          </div>
        )}

        {/* Animatie */}
        {animatie && (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-coral-50 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
              <Heart className="w-10 h-10 text-coral-500 animate-spin" />
            </div>
            <h2 className="text-2xl font-display font-bold text-navy-500 mb-2">Even denken...</h2>
            <p className="text-navy-500/60">We zoeken het perfecte date-idee voor jullie!</p>
          </div>
        )}

        {/* Stap 5: Resultaat */}
        {stap === 5 && resultaat && !animatie && (
          <div>
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 bg-coral-50 text-coral-500 px-4 py-2 rounded-full text-sm font-medium mb-4">
                <Sparkles className="w-4 h-4" /> Jullie perfecte date
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-coral-100">
              <div className="bg-gradient-to-br from-navy-500 to-navy-600 p-8 text-center">
                <ResultaatIcon className="w-16 h-16 text-coral-400 mx-auto mb-4" />
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">{resultaat.naam}</h2>
              </div>

              <div className="p-8">
                <p className="text-navy-500/80 text-lg mb-6">{resultaat.beschrijving}</p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                  <div className="bg-warmwit rounded-xl p-3 text-center">
                    <Wallet className="w-5 h-5 text-goud-500 mx-auto mb-1" />
                    <span className="text-xs text-navy-500/60">Budget</span>
                    <p className="text-sm font-medium text-navy-500">{resultaat.budget}</p>
                  </div>
                  <div className="bg-warmwit rounded-xl p-3 text-center">
                    <Clock className="w-5 h-5 text-goud-500 mx-auto mb-1" />
                    <span className="text-xs text-navy-500/60">Duur</span>
                    <p className="text-sm font-medium text-navy-500">{resultaat.duur}</p>
                  </div>
                  <div className="bg-warmwit rounded-xl p-3 text-center">
                    <MapPin className="w-5 h-5 text-goud-500 mx-auto mb-1" />
                    <span className="text-xs text-navy-500/60">Locatie</span>
                    <p className="text-sm font-medium text-navy-500">{resultaat.locatie}</p>
                  </div>
                  <div className="bg-warmwit rounded-xl p-3 text-center">
                    <Sun className="w-5 h-5 text-goud-500 mx-auto mb-1" />
                    <span className="text-xs text-navy-500/60">Tijdstip</span>
                    <p className="text-sm font-medium text-navy-500">{resultaat.tijdstip}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {resultaat.sfeer.map((s) => (
                    <span key={s} className="bg-coral-50 text-coral-500 px-3 py-1 rounded-full text-sm font-medium">{s}</span>
                  ))}
                </div>

                {resultaat.tip && (
                  <div className="bg-goud-50 rounded-xl p-4 mb-6">
                    <p className="text-sm text-goud-700"><span className="font-bold">💡 Tip:</span> {resultaat.tip}</p>
                  </div>
                )}

                {resultaat.shop_link && (
                  <Link href={resultaat.shop_link} className="block bg-coral-500 text-white text-center py-3 rounded-full font-medium hover:bg-coral-600 transition-colors mb-4">
                    <ShoppingBag className="w-5 h-5 inline mr-2" /> Bestel dit in onze shop
                  </Link>
                )}

                <div className="flex gap-3">
                  <button onClick={genereerDate} className="flex-1 bg-navy-500 text-white py-3 rounded-full font-medium hover:bg-navy-600 transition-colors flex items-center justify-center gap-2">
                    <RefreshCw className="w-5 h-5" /> Ander idee
                  </button>
                  <button onClick={reset} className="flex-1 border-2 border-navy-200 text-navy-500 py-3 rounded-full font-medium hover:bg-navy-50 transition-colors flex items-center justify-center gap-2">
                    <ArrowLeft className="w-5 h-5" /> Opnieuw
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================
// MAIN PAGE
// ============================================
export default function GeneratorPage() {
  return (
    <main className="bg-warmwit min-h-screen">
      <Navbar />
      <DateGenerator />
    </main>
  );
}
