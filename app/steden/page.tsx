"use client";

import { useState } from "react";
import {
  MapPin,
  Shuffle,
  BookOpen,
  Clock,
  Wallet,
  ArrowRight,
  Search,
  Loader2,
  Star,
  ExternalLink,
} from "lucide-react";

import Link from "next/link";
import {
  useDateIdeeen,
  useSteden,
  useLocaties,
  getDatesByStad,
  getLocatieCategorieen,
  filterLocaties,
  type DateIdee,
  type Locatie,
} from "@/lib/useData2";
import Navbar from "@/components/navbar";
import { getIcon } from "@/lib/icons";

// ============================================
// LOCATIE KAART
// ============================================
function LocatieKaart({ locatie }: { locatie: Locatie }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg hover:border-coral-100 transition-all group">
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <span className="text-xs font-medium text-coral-500 bg-coral-50 px-2 py-0.5 rounded-full">
            {locatie.categorie}
          </span>
          {locatie.prijs_niveau && (
            <span className="text-sm font-bold text-goud-500">{locatie.prijs_niveau}</span>
          )}
        </div>

        <h3 className="font-display font-bold text-navy-500 text-lg mb-1 group-hover:text-coral-500 transition-colors">
          {locatie.naam}
        </h3>

        {locatie.beschrijving && (
          <p className="text-sm text-navy-500/60 mb-3">{locatie.beschrijving}</p>
        )}

        {locatie.tags && locatie.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {locatie.tags.map((tag) => (
              <span key={tag} className="bg-navy-50 text-navy-400 px-2 py-0.5 rounded-full text-xs">
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center gap-4 text-xs text-navy-500/50 mb-3">
          {locatie.rating > 0 && (
            <span className="flex items-center gap-1">
              <Star className="w-3 h-3 text-goud-500 fill-goud-500" /> {locatie.rating}
            </span>
          )}
          {locatie.adres && (
            <span className="flex items-center gap-1 truncate">
              <MapPin className="w-3 h-3" /> {locatie.adres}
            </span>
          )}
        </div>

        <div className="flex gap-2">
          {locatie.website && (
            <a href={locatie.website} target="_blank" rel="noopener noreferrer"
              className="flex-1 bg-navy-500 text-white text-center py-2 rounded-full text-sm font-medium hover:bg-navy-600 transition-colors flex items-center justify-center gap-1">
              <ExternalLink className="w-3.5 h-3.5" /> Website
            </a>
          )}
          {locatie.affiliate_link && (
            <a href={locatie.affiliate_link} target="_blank" rel="noopener noreferrer"
              className="flex-1 bg-coral-500 text-white text-center py-2 rounded-full text-sm font-medium hover:bg-coral-600 transition-colors">
              Boek met korting
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================
// STEDEN PAGINA
// ============================================
function StedenPagina() {
  const { steden, laden: stedenLaden } = useSteden();
  const { ideeen, laden: ideeenLaden } = useDateIdeeen();
  const [activeStad, setActiveStad] = useState<{ id: string; naam: string } | null>(null);
  const [filterCategorie, setFilterCategorie] = useState<string>("Alle");
  const [activeTab, setActiveTab] = useState<"ideeen" | "locaties">("ideeen");
  const [locatieFilter, setLocatieFilter] = useState<string>("Alles");
  const [zoekterm, setZoekterm] = useState("");

  const { locaties, laden: locatiesLaden } = useLocaties(activeStad?.id);

  const laden = stedenLaden || ideeenLaden;

  const categorieën = [
    "Alle", "Culinair", "Actief", "Creatief", "Entertainment", "Cultuur", "Buiten",
  ];

  const stadDates = activeStad ? getDatesByStad(ideeen, activeStad.naam) : [];
  const gefilterdeStadDates =
    filterCategorie === "Alle"
      ? stadDates
      : stadDates.filter((d) => d.categorie === filterCategorie);

  const locatieCategorieen = ["Alles", ...getLocatieCategorieen(locaties)];
  const gefilterdeLocaties = filterLocaties(locaties, {
    categorie: locatieFilter,
    zoekterm: zoekterm,
  });

  if (laden) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-10 h-10 text-coral-500 animate-spin mx-auto mb-4" />
          <p className="text-navy-500/60 font-medium">Steden laden...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-navy-500 mb-3">
            Ontdek per Stad
          </h1>
          <p className="text-navy-500/60 max-w-lg mx-auto">
            Bekijk de leukste date-activiteiten en plekken bij jou in de buurt. Kies je stad en laat je inspireren!
          </p>
        </div>

        {/* Stad selectie */}
        {!activeStad ? (
          <div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {steden.map((stad) => {
                const aantalDates = getDatesByStad(ideeen, stad.naam).length;
                return (
                  <button key={stad.id} onClick={() => setActiveStad({ id: stad.id, naam: stad.naam })}
                    className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-coral-200 hover:-translate-y-1 transition-all text-center group">
                    <span className="text-4xl mb-3 block">{stad.emoji}</span>
                    <h3 className="font-display font-bold text-navy-500 mb-1 group-hover:text-coral-500 transition-colors">
                      {stad.naam}
                    </h3>
                    <p className="text-sm text-navy-500/50">{aantalDates} date ideeën</p>
                  </button>
                );
              })}
            </div>

            <div className="mt-16 text-center">
              <div className="bg-gradient-to-br from-navy-500 to-navy-600 rounded-2xl p-8 text-white">
                <MapPin className="w-10 h-10 text-coral-400 mx-auto mb-4" />
                <h2 className="text-2xl font-display font-bold mb-2">Jouw stad er niet bij?</h2>
                <p className="text-white/70 mb-6 max-w-md mx-auto">
                  We breiden continu uit! Veel van onze date-ideeën zijn overal in Nederland te doen.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link href="/generator"
                    className="bg-coral-500 text-white px-6 py-3 rounded-full font-medium hover:bg-coral-600 transition-colors flex items-center justify-center gap-2">
                    <Shuffle className="w-5 h-5" /> Probeer de Generator
                  </Link>
                  <Link href="/abc"
                    className="bg-white/10 text-white px-6 py-3 rounded-full font-medium hover:bg-white/20 transition-colors border border-white/20 flex items-center justify-center gap-2">
                    <BookOpen className="w-5 h-5" /> ABC Date Ideeën
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <button onClick={() => {
              setActiveStad(null);
              setFilterCategorie("Alle");
              setActiveTab("ideeen");
              setLocatieFilter("Alles");
              setZoekterm("");
            }}
              className="text-navy-500/60 hover:text-coral-500 transition-colors flex items-center gap-2 mb-6">
              ← Terug naar alle steden
            </button>

            {/* Stad header */}
            <div className="bg-gradient-to-br from-navy-500 to-navy-600 rounded-2xl p-8 mb-8 text-center">
              <span className="text-5xl mb-3 block">
                {steden.find((s) => s.naam === activeStad.naam)?.emoji || "📍"}
              </span>
              <h2 className="text-3xl font-display font-bold text-white mb-2">{activeStad.naam}</h2>
              <p className="text-white/70">
                {stadDates.length} date ideeën · {locaties.length} locaties
              </p>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-8">
              <button onClick={() => setActiveTab("ideeen")}
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  activeTab === "ideeen"
                    ? "bg-coral-500 text-white"
                    : "bg-white text-navy-500/70 hover:bg-coral-50 hover:text-coral-500"
                }`}>
                💡 Date Ideeën ({stadDates.length})
              </button>
              <button onClick={() => setActiveTab("locaties")}
                className={`px-6 py-3 rounded-full font-medium transition-all ${
                  activeTab === "locaties"
                    ? "bg-coral-500 text-white"
                    : "bg-white text-navy-500/70 hover:bg-coral-50 hover:text-coral-500"
                }`}>
                📍 Locaties ({locaties.length})
              </button>
            </div>

            {/* TAB: Date Ideeën */}
            {activeTab === "ideeen" && (
              <>
                <div className="flex flex-wrap gap-2 mb-8">
                  {categorieën.map((cat) => {
                    const aantal = cat === "Alle" ? stadDates.length : stadDates.filter((d) => d.categorie === cat).length;
                    if (cat !== "Alle" && aantal === 0) return null;
                    return (
                      <button key={cat} onClick={() => setFilterCategorie(cat)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          filterCategorie === cat
                            ? "bg-coral-500 text-white"
                            : "bg-white text-navy-500/70 hover:bg-coral-50 hover:text-coral-500"
                        }`}>
                        {cat} ({aantal})
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {gefilterdeStadDates.map((date) => {
                    const IconComponent = getIcon(date.icon);
                    return (
                      <div key={date.id}
                        className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg hover:border-coral-100 transition-all group">
                        <div className="bg-gradient-to-br from-navy-500 to-navy-600 p-6 text-center">
                          <IconComponent className="w-10 h-10 text-coral-400 mx-auto mb-2" />
                          <h3 className="font-display font-bold text-white">{date.naam}</h3>
                        </div>
                        <div className="p-5">
                          <p className="text-sm text-navy-500/60 mb-4">{date.beschrijving}</p>
                          <div className="flex flex-wrap gap-2 mb-4">
                            {date.sfeer.map((s) => (
                              <span key={s} className="bg-coral-50 text-coral-500 px-2 py-0.5 rounded-full text-xs font-medium">{s}</span>
                            ))}
                            <span className="bg-navy-50 text-navy-400 px-2 py-0.5 rounded-full text-xs font-medium">{date.categorie}</span>
                          </div>
                          <div className="flex items-center justify-between text-xs text-navy-500/50 mb-4">
                            <span className="flex items-center gap-1"><Wallet className="w-3 h-3" /> {date.budget}</span>
                            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {date.duur}</span>
                            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {date.locatie}</span>
                          </div>
                          <div className="bg-goud-50 rounded-lg p-3">
                            <p className="text-xs text-goud-700"><span className="font-bold">💡 Tip:</span> {date.tip}</p>
                          </div>
                          {date.shop_link && (
                            <Link href={date.shop_link}
                              className="block mt-4 bg-coral-500 text-white text-center py-2 rounded-full text-sm font-medium hover:bg-coral-600 transition-colors">
                              Bestel in shop
                            </Link>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {gefilterdeStadDates.length === 0 && (
                  <div className="text-center py-12">
                    <Search className="w-12 h-12 text-navy-500/20 mx-auto mb-4" />
                    <h3 className="text-xl font-display font-bold text-navy-500 mb-2">Geen resultaten</h3>
                    <p className="text-navy-500/60">Probeer een andere categorie of bekijk alle ideeën.</p>
                    <button onClick={() => setFilterCategorie("Alle")} className="mt-4 text-coral-500 font-medium hover:underline">
                      Toon alle ideeën
                    </button>
                  </div>
                )}
              </>
            )}

            {/* TAB: Locaties */}
            {activeTab === "locaties" && (
              <>
                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-navy-500/40" />
                    <input
                      type="text"
                      value={zoekterm}
                      onChange={(e) => setZoekterm(e.target.value)}
                      placeholder="Zoek op naam, tag..."
                      className="w-full pl-10 pr-4 py-2.5 rounded-full border border-gray-200 text-sm focus:outline-none focus:border-coral-500 bg-white"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {locatieCategorieen.map((cat) => (
                      <button key={cat} onClick={() => setLocatieFilter(cat)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          locatieFilter === cat
                            ? "bg-coral-500 text-white"
                            : "bg-white text-navy-500/70 hover:bg-coral-50 hover:text-coral-500"
                        }`}>
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {locatiesLaden ? (
                  <div className="text-center py-12">
                    <Loader2 className="w-8 h-8 text-coral-500 animate-spin mx-auto mb-3" />
                    <p className="text-navy-500/60">Locaties laden...</p>
                  </div>
                ) : gefilterdeLocaties.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {gefilterdeLocaties.map((locatie) => (
                      <LocatieKaart key={locatie.id} locatie={locatie} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <MapPin className="w-12 h-12 text-navy-500/20 mx-auto mb-4" />
                    <h3 className="text-xl font-display font-bold text-navy-500 mb-2">Geen locaties gevonden</h3>
                    <p className="text-navy-500/60 mb-4">
                      {zoekterm ? "Probeer een andere zoekterm." : "We voegen binnenkort locaties toe voor deze stad!"}
                    </p>
                    {zoekterm && (
                      <button onClick={() => { setZoekterm(""); setLocatieFilter("Alles"); }}
                        className="text-coral-500 font-medium hover:underline">
                        Wis filters
                      </button>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================
// MAIN PAGE
// ============================================
export default function StedenPage() {
  return (
    <main className="bg-warmwit min-h-screen">
      <Navbar />
      <StedenPagina />
    </main>
  );
}
