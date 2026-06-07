"use client";

import { useState } from "react";
import {
  Heart,
  Sparkles,
  ShoppingBag,
  MapPin,
  Shuffle,
  BookOpen,
  Star,
  Clock,
  Users,
  Gift,
  X,
  Menu,
  ShoppingCart,
  Check,
  Eye,
  ArrowRight,
  Download,
  Printer,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import { useProducten, type Product } from "@/lib/useData2";
import Navbar from "@/components/navbar";

// ============================================
// NAVBAR
// ============================================

// ============================================
// SHOP PAGINA — SUPABASE VERSIE
// ============================================
function ShopPagina() {
  const { producten, laden } = useProducten();
  const [filterCategorie, setFilterCategorie] = useState<string>("Alle");
  const [geselecteerdProduct, setGeselecteerdProduct] = useState<Product | null>(null);
  const [winkelmand, setWinkelmand] = useState<string[]>([]);
  const [toonMandMelding, setToonMandMelding] = useState(false);

  const categorieën = ["Alle", "Mysterie", "Escape", "Challenges", "Bundel", "Seizoen"];
  const gefilterdeProducten = filterCategorie === "Alle"
    ? producten
    : producten.filter((p) => p.categorie === filterCategorie);

  const voegToeAanMand = (productId: string) => {
    if (!winkelmand.includes(productId)) {
      setWinkelmand([...winkelmand, productId]);
      setToonMandMelding(true);
      setTimeout(() => setToonMandMelding(false), 2000);
    }
  };

  const badgeKleur: Record<string, string> = {
    Bestseller: "bg-coral-500 text-white",
    Nieuw: "bg-goud-500 text-white",
    Populair: "bg-navy-400 text-white",
    Aanbieding: "bg-green-500 text-white",
  };

  const moeilijkheidKleur: Record<string, string> = {
    Makkelijk: "text-green-600 bg-green-50",
    Gemiddeld: "text-goud-600 bg-goud-50",
    Uitdagend: "text-coral-600 bg-coral-50",
  };

  if (laden) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-10 h-10 text-coral-500 animate-spin mx-auto mb-4" />
          <p className="text-navy-500/60 font-medium">Shop laden...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Winkelmand melding */}
        {toonMandMelding && (
          <div className="fixed top-20 right-4 z-50 bg-green-500 text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-2 animate-bounce">
            <Check className="w-5 h-5" /> Toegevoegd aan winkelmand!
          </div>
        )}

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-navy-500 mb-3">Date Night Shop</h1>
          <p className="text-navy-500/60 max-w-lg mx-auto">
            Unieke date-ervaringen voor thuis. Direct te downloaden na bestelling.
          </p>
        </div>

        {/* USP balk */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { icon: Download, tekst: "Direct downloaden" },
            { icon: Printer, tekst: "Print & speel" },
            { icon: Clock, tekst: "2-3 uur plezier" },
            { icon: Gift, tekst: "Perfect als cadeau" },
          ].map((usp) => (
            <div key={usp.tekst} className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
              <usp.icon className="w-6 h-6 text-coral-500 mx-auto mb-2" />
              <span className="text-sm font-medium text-navy-500">{usp.tekst}</span>
            </div>
          ))}
        </div>

        {/* Categorie filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categorieën.map((cat) => {
            const aantal = cat === "Alle" ? producten.length : producten.filter((p) => p.categorie === cat).length;
            return (
              <button key={cat} onClick={() => setFilterCategorie(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  filterCategorie === cat
                    ? "bg-coral-500 text-white shadow-md"
                    : "bg-white text-navy-500/70 hover:bg-coral-50 hover:text-coral-500"
                }`}>
                {cat} ({aantal})
              </button>
            );
          })}
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {gefilterdeProducten.map((product) => (
            <div key={product.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100">
              {/* Product header */}
              <div className="relative h-52 bg-gradient-to-br from-navy-500 to-navy-700 flex items-center justify-center p-6">
                {product.categorie === "Mysterie" && <Sparkles className="w-20 h-20 text-coral-400/30" />}
                {product.categorie === "Escape" && <Eye className="w-20 h-20 text-coral-400/30" />}
                {product.categorie === "Challenges" && <Gift className="w-20 h-20 text-coral-400/30" />}
                {product.categorie === "Bundel" && <ShoppingBag className="w-20 h-20 text-coral-400/30" />}
                {product.categorie === "Seizoen" && <Heart className="w-20 h-20 text-coral-400/30 fill-coral-400/30" />}

                {product.badge && (
                  <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold ${badgeKleur[product.badge]}`}>
                    {product.badge}
                  </span>
                )}

                <button onClick={() => setGeselecteerdProduct(product)}
                  className="absolute top-4 right-4 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/40 transition-colors">
                  <Eye className="w-4 h-4 text-white" />
                </button>

                {product.oude_prijs && (
                  <div className="absolute bottom-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                    -{Math.round((1 - product.prijs / product.oude_prijs) * 100)}%
                  </div>
                )}
              </div>

              {/* Product info */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-medium text-coral-500 uppercase tracking-wider">{product.categorie}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${moeilijkheidKleur[product.moeilijkheid]}`}>
                    {product.moeilijkheid}
                  </span>
                </div>

                <h3 className="text-lg font-display font-bold text-navy-500 mb-2">{product.naam}</h3>
                <p className="text-sm text-navy-500/60 mb-4">{product.beschrijving}</p>

                <div className="flex items-center gap-4 text-xs text-navy-500/50 mb-4">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {product.duur}</span>
                  <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {product.spelers}</span>
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-goud-500 fill-goud-500" />
                    <span className="text-sm font-medium text-navy-500">{product.rating}</span>
                  </div>
                  <span className="text-sm text-navy-500/40">({product.reviews} reviews)</span>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    {product.oude_prijs && (
                      <span className="text-sm text-navy-500/40 line-through mr-2">€{product.oude_prijs.toFixed(2)}</span>
                    )}
                    <span className="text-2xl font-bold text-navy-500">€{product.prijs.toFixed(2)}</span>
                  </div>
                  <button onClick={() => voegToeAanMand(product.id)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      winkelmand.includes(product.id)
                        ? "bg-green-500 text-white"
                        : "bg-coral-500 text-white hover:bg-coral-600"
                    }`}>
                    {winkelmand.includes(product.id) ? (
                      <span className="flex items-center gap-1"><Check className="w-4 h-4" /> Toegevoegd</span>
                    ) : (
                      <span className="flex items-center gap-1"><ShoppingCart className="w-4 h-4" /> In winkelmand</span>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Winkelmand samenvatting */}
        {winkelmand.length > 0 && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-navy-500 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-coral-500 rounded-full flex items-center justify-center">
                <ShoppingCart className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold">{winkelmand.length} {winkelmand.length === 1 ? "product" : "producten"}</p>
                <p className="text-sm text-white/70">
                  €{winkelmand.reduce((total, id) => {
                    const product = producten.find((p) => p.id === id);
                    return total + (product?.prijs || 0);
                  }, 0).toFixed(2)}
                </p>
              </div>
            </div>
            <Link href="/checkout" className="bg-coral-500 text-white px-6 py-2 rounded-full font-medium hover:bg-coral-600 transition-colors flex items-center gap-2">
              Afrekenen <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        {/* Product detail modal */}
        {geselecteerdProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setGeselecteerdProduct(null)}>
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <div className="bg-gradient-to-br from-navy-500 to-navy-700 p-8 text-center relative">
                <button onClick={() => setGeselecteerdProduct(null)}
                  className="absolute top-4 right-4 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/40 transition-colors">
                  <X className="w-5 h-5 text-white" />
                </button>
                {geselecteerdProduct.badge && (
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-4 ${badgeKleur[geselecteerdProduct.badge]}`}>
                    {geselecteerdProduct.badge}
                  </span>
                )}
                <h2 className="text-2xl font-display font-bold text-white">{geselecteerdProduct.naam}</h2>
              </div>

              <div className="p-8">
                <p className="text-navy-500/80 mb-6">{geselecteerdProduct.lange_beschrijving}</p>

                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="bg-warmwit rounded-xl p-3 text-center">
                    <Clock className="w-5 h-5 text-goud-500 mx-auto mb-1" />
                    <span className="text-xs text-navy-500/60">Duur</span>
                    <p className="text-sm font-medium text-navy-500">{geselecteerdProduct.duur}</p>
                  </div>
                  <div className="bg-warmwit rounded-xl p-3 text-center">
                    <Users className="w-5 h-5 text-goud-500 mx-auto mb-1" />
                    <span className="text-xs text-navy-500/60">Spelers</span>
                    <p className="text-sm font-medium text-navy-500">{geselecteerdProduct.spelers}</p>
                  </div>
                  <div className="bg-warmwit rounded-xl p-3 text-center">
                    <Sparkles className="w-5 h-5 text-goud-500 mx-auto mb-1" />
                    <span className="text-xs text-navy-500/60">Niveau</span>
                    <p className="text-sm font-medium text-navy-500">{geselecteerdProduct.moeilijkheid}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="font-display font-bold text-navy-500 mb-3">Wat krijg je?</h3>
                  <ul className="space-y-2">
                    {geselecteerdProduct.wat_krijg_je.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-navy-500/70">
                        <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-goud-50 rounded-xl p-4 mb-6">
                  <p className="text-sm text-goud-700">
                    <span className="font-bold">👥 Voor wie:</span> {geselecteerdProduct.voor_wie}
                  </p>
                </div>

                <div className="flex items-center gap-2 mb-6">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-5 h-5 ${i < Math.floor(geselecteerdProduct.rating) ? "text-goud-500 fill-goud-500" : "text-gray-200"}`} />
                    ))}
                  </div>
                  <span className="font-medium text-navy-500">{geselecteerdProduct.rating}</span>
                  <span className="text-navy-500/40">({geselecteerdProduct.reviews} reviews)</span>
                </div>

                <div className="flex items-center justify-between border-t border-gray-100 pt-6">
                  <div>
                    {geselecteerdProduct.oude_prijs && (
                      <span className="text-lg text-navy-500/40 line-through mr-2">€{geselecteerdProduct.oude_prijs.toFixed(2)}</span>
                    )}
                    <span className="text-3xl font-bold text-navy-500">€{geselecteerdProduct.prijs.toFixed(2)}</span>
                  </div>
                  <button onClick={() => { voegToeAanMand(geselecteerdProduct.id); setGeselecteerdProduct(null); }}
                    className={`px-6 py-3 rounded-full font-medium transition-all ${
                      winkelmand.includes(geselecteerdProduct.id)
                        ? "bg-green-500 text-white"
                        : "bg-coral-500 text-white hover:bg-coral-600 hover:scale-105"
                    }`}>
                    {winkelmand.includes(geselecteerdProduct.id) ? (
                      <span className="flex items-center gap-2"><Check className="w-5 h-5" /> Al in winkelmand</span>
                    ) : (
                      <span className="flex items-center gap-2"><ShoppingCart className="w-5 h-5" /> In winkelmand</span>
                    )}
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
export default function ShopPage() {
  return (
    <main className="bg-warmwit min-h-screen">
      <Navbar />
      <ShopPagina />
    </main>
  );
}

