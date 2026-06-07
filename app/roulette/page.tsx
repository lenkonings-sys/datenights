"use client";

import { useState, useCallback } from "react";
import {
  Sparkles,
  ShoppingBag,
  RotateCw,
  Plus,
  Trash2,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/navbar";
import { useDateIdeeen } from "@/lib/useData2";
// ============================================
// KLEUREN
// ============================================
const wielKleuren = [
  "#E8566D", "#1A1A2E", "#D4A853", "#D44460", "#474787",
  "#B8922A", "#B83350", "#7575A5", "#DFAF47", "#9C2240",
  "#A3A3C3", "#E7C375",
];

// ============================================
// HELPER: Pak random opties uit Supabase data
// ============================================
function getRandomOpties(ideeen: { naam: string }[], aantal: number = 8): string[] {
  const shuffled = [...ideeen].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(aantal, shuffled.length)).map((d) => d.naam);
}

// ============================================
// DATE ROULETTE — SUPABASE VERSIE
// ============================================
function DateRoulette() {
  const { ideeen, laden } = useDateIdeeen();
  const [opties, setOpties] = useState<string[] | null>(null);
  const [nieuweOptie, setNieuweOptie] = useState("");
  const [draaiHoek, setDraaiHoek] = useState(0);
  const [isDraaien, setIsDraaien] = useState(false);
  const [winnaar, setWinnaar] = useState<string | null>(null);
  const [toonConfetti, setToonConfetti] = useState(false);

  // Zodra data geladen is en opties nog niet gezet zijn, vul ze
  if (!laden && ideeen.length > 0 && opties === null) {
    setOpties(getRandomOpties(ideeen));
  }

  const huidigeOpties = opties ?? [];

  const nieuweRandomOpties = useCallback(() => {
    if (ideeen.length > 0) {
      setOpties(getRandomOpties(ideeen));
      setWinnaar(null);
    }
  }, [ideeen]);

  const voegOptieToe = () => {
    if (nieuweOptie.trim() && huidigeOpties.length < 16) {
      setOpties([...huidigeOpties, nieuweOptie.trim()]);
      setNieuweOptie("");
    }
  };

  const verwijderOptie = (index: number) => {
    if (huidigeOpties.length > 2) {
      setOpties(huidigeOpties.filter((_, i) => i !== index));
    }
  };

  const draai = () => {
    if (isDraaien || huidigeOpties.length < 2) return;
    setIsDraaien(true);
    setWinnaar(null);
    setToonConfetti(false);

    const extraRondes = 5 + Math.random() * 5;
    const randomHoek = Math.random() * 360;
    const totaleHoek = draaiHoek + extraRondes * 360 + randomHoek;
    setDraaiHoek(totaleHoek);

    setTimeout(() => {
      const normaalHoek = totaleHoek % 360;
      const segmentGrootte = 360 / huidigeOpties.length;
      const winIndex = Math.floor(((360 - (normaalHoek % 360)) % 360) / segmentGrootte);
      setWinnaar(huidigeOpties[winIndex % huidigeOpties.length]);
      setIsDraaien(false);
      setToonConfetti(true);
      setTimeout(() => setToonConfetti(false), 3000);
    }, 4000);
  };

  // Loading state
  if (laden) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-10 h-10 text-coral-500 animate-spin mx-auto mb-4" />
          <p className="text-navy-500/60 font-medium">Roulette laden...</p>
        </div>
      </div>
    );
  }

  const segmentGrootte = 360 / huidigeOpties.length;

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-navy-500 mb-3">Date Roulette</h1>
          <p className="text-navy-500/60 max-w-lg mx-auto">Draai aan het wiel en doe wat eruit komt — geen excuses! Pas de opties aan of gebruik onze suggesties.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Links: Opties */}
          <div className="lg:col-span-1 order-2 lg:order-1">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-display font-bold text-navy-500 mb-4">Opties ({huidigeOpties.length}/16)</h3>
              <div className="flex gap-2 mb-4">
                <input type="text" value={nieuweOptie} onChange={(e) => setNieuweOptie(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && voegOptieToe()} placeholder="Voeg optie toe..." maxLength={25}
                  className="flex-1 px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-coral-500" />
                <button onClick={voegOptieToe} disabled={!nieuweOptie.trim() || huidigeOpties.length >= 16}
                  className="bg-coral-500 text-white p-2 rounded-lg hover:bg-coral-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-2 max-h-80 overflow-y-auto">
                {huidigeOpties.map((optie, index) => (
                  <div key={index} className="flex items-center gap-2 p-2 rounded-lg hover:bg-warmwit group">
                    <div className="w-4 h-4 rounded-full flex-shrink-0" style={{ backgroundColor: wielKleuren[index % wielKleuren.length] }} />
                    <span className="text-sm text-navy-500 flex-1 truncate">{optie}</span>
                    <button onClick={() => verwijderOptie(index)} className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-600 transition-all" disabled={huidigeOpties.length <= 2}>
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
              <button onClick={nieuweRandomOpties} className="w-full mt-4 text-sm text-navy-500/60 hover:text-coral-500 transition-colors">
                🔄 Nieuwe random opties
              </button>
            </div>
          </div>

          {/* Rechts: Wiel */}
          <div className="lg:col-span-2 order-1 lg:order-2 flex flex-col items-center">
            {toonConfetti && (
              <div className="fixed inset-0 pointer-events-none z-50">
                {[...Array(50)].map((_, i) => (
                  <div key={i} className="absolute animate-bounce" style={{
                    left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`,
                    width: `${8 + Math.random() * 8}px`, height: `${8 + Math.random() * 8}px`,
                    backgroundColor: wielKleuren[Math.floor(Math.random() * wielKleuren.length)],
                    borderRadius: Math.random() > 0.5 ? "50%" : "0",
                    animationDelay: `${Math.random() * 2}s`, animationDuration: `${1 + Math.random() * 2}s`,
                  }} />
                ))}
              </div>
            )}

            <div className="relative mb-[-20px] z-10">
              <div className="w-0 h-0 border-l-[15px] border-r-[15px] border-t-[25px] border-l-transparent border-r-transparent border-t-coral-500" />
            </div>

            <div className="relative">
              <svg width="350" height="350" viewBox="0 0 350 350"
                className="transition-transform duration-[4000ms] ease-out drop-shadow-xl"
                style={{ transform: `rotate(${draaiHoek}deg)` }}>
                {huidigeOpties.map((optie, index) => {
                  const startHoek = index * segmentGrootte;
                  const eindHoek = (index + 1) * segmentGrootte;
                  const startRad = ((startHoek - 90) * Math.PI) / 180;
                  const eindRad = ((eindHoek - 90) * Math.PI) / 180;
                  const x1 = 175 + 170 * Math.cos(startRad);
                  const y1 = 175 + 170 * Math.sin(startRad);
                  const x2 = 175 + 170 * Math.cos(eindRad);
                  const y2 = 175 + 170 * Math.sin(eindRad);
                  const largeArc = segmentGrootte > 180 ? 1 : 0;
                  const midRad = (((startHoek + eindHoek) / 2 - 90) * Math.PI) / 180;
                  const textX = 175 + 110 * Math.cos(midRad);
                  const textY = 175 + 110 * Math.sin(midRad);
                  const textRotatie = (startHoek + eindHoek) / 2;

                  return (
                    <g key={index}>
                      <path d={`M 175 175 L ${x1} ${y1} A 170 170 0 ${largeArc} 1 ${x2} ${y2} Z`}
                        fill={wielKleuren[index % wielKleuren.length]} stroke="white" strokeWidth="2" />
                      <text x={textX} y={textY} fill="white" fontSize={huidigeOpties.length > 10 ? "9" : "11"}
                        fontWeight="bold" textAnchor="middle" dominantBaseline="middle"
                        transform={`rotate(${textRotatie}, ${textX}, ${textY})`}>
                        {optie.length > 14 ? optie.substring(0, 12) + "..." : optie}
                      </text>
                    </g>
                  );
                })}
                <circle cx="175" cy="175" r="25" fill="white" />
                <circle cx="175" cy="175" r="22" fill="#1A1A2E" />
                <text x="175" y="175" fill="white" fontSize="10" fontWeight="bold" textAnchor="middle" dominantBaseline="middle">DRAAI</text>
              </svg>
            </div>

            <button onClick={draai} disabled={isDraaien || huidigeOpties.length < 2}
              className={`mt-8 px-10 py-4 rounded-full text-lg font-medium transition-all flex items-center gap-3 ${isDraaien ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-coral-500 text-white hover:bg-coral-600 hover:scale-105"}`}>
              <RotateCw className={`w-6 h-6 ${isDraaien ? "animate-spin" : ""}`} />
              {isDraaien ? "Aan het draaien..." : "Draai het wiel!"}
            </button>

            {winnaar && !isDraaien && (
              <div className="mt-8 text-center animate-bounce">
                <div className="bg-white rounded-2xl shadow-lg p-8 border-2 border-coral-200 max-w-md">
                  <Sparkles className="w-8 h-8 text-goud-500 mx-auto mb-3" />
                  <p className="text-sm text-navy-500/60 mb-2">Jullie gaan...</p>
                  <h2 className="text-3xl font-display font-bold text-navy-500 mb-4">{winnaar}!</h2>
                  <p className="text-navy-500/60 text-sm mb-6">Geen excuses — dit is jullie date! 😄</p>
                  <div className="flex gap-3">
                    <button onClick={draai} className="flex-1 bg-navy-500 text-white py-3 rounded-full font-medium hover:bg-navy-600 transition-colors flex items-center justify-center gap-2">
                      <RotateCw className="w-5 h-5" /> Nog een keer
                    </button>
                    <Link href="/shop" className="flex-1 bg-coral-500 text-white py-3 rounded-full font-medium hover:bg-coral-600 transition-colors flex items-center justify-center gap-2">
                      <ShoppingBag className="w-5 h-5" /> Bekijk Shop
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================
// MAIN PAGE
// ============================================
export default function RoulettePage() {
  return (
    <main className="bg-warmwit min-h-screen">
      <Navbar />
      <DateRoulette />
    </main>
  );
}
