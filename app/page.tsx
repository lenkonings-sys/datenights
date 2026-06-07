"use client";

import { useState, useEffect } from "react";
import {
  Heart,
  Sparkles,
  ShoppingBag,
  MapPin,
  Shuffle,
  BookOpen,
  ChevronRight,
  Star,
  Gift,
  Users,
  ArrowRight,
  Loader2,
} from "lucide-react";
import Navbar from "@/components/navbar";
import { useProducten } from "@/lib/useData2";
import Link from "next/link";

// ============================================

// ============================================
// HERO SECTION
// ============================================
function Hero() {
  const woorden = ["onvergetelijke", "romantische", "spannende", "creatieve"];
  const [woordIndex, setWoordIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setWoordIndex((prev) => (prev + 1) % woorden.length);
        setFade(true);
      }, 400);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-navy-500 via-navy-600 to-navy-700" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-coral-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-goud-500/10 rounded-full blur-3xl" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <Heart
            key={i}
            className="absolute text-coral-500/10 fill-coral-500/10 animate-pulse"
            style={{
              width: `${20 + i * 8}px`,
              height: `${20 + i * 8}px`,
              top: `${15 + i * 14}%`,
              left: `${5 + i * 17}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${3 + i * 0.5}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-8">
          <Sparkles className="w-4 h-4 text-goud-500" />
          <span className="text-white/80 text-sm">
            Nieuw: Moord-Mysterie Date Avond — binnenkort beschikbaar!
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight">
          Maak van elke avond
          <br />
          een{" "}
          <span
            className={`text-coral-400 inline-block transition-all duration-400 ${
              fade ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
            }`}
          >
            {woorden[woordIndex]}
          </span>
          <br />
          date
        </h1>

        <p className="text-lg sm:text-xl text-white/70 mb-10 max-w-2xl mx-auto">
          Bestel unieke date-ervaringen, ontdek activiteiten bij jou in de buurt
          of laat ons het perfecte date-idee voor je genereren.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/shop"
            className="bg-coral-500 text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-coral-600 transition-all hover:scale-105 flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-5 h-5" />
            Bekijk de Shop
          </Link>
          <Link
            href="/generator"
            className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-white/20 transition-all border border-white/20 flex items-center justify-center gap-2"
          >
            <Shuffle className="w-5 h-5" />
            Genereer een Date
          </Link>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronRight className="w-6 h-6 text-white/50 rotate-90" />
      </div>
    </section>
  );
}

// ============================================
// FEATURES SECTION
// ============================================
function Features() {
  const features = [
    {
      icon: ShoppingBag,
      titel: "Unieke Date Ervaringen",
      beschrijving:
        "Bestel zelfgemaakte moord-mysteries, escape rooms en date challenges. Direct digitaal geleverd.",
      kleur: "coral",
      link: "/shop",
    },
    {
      icon: Shuffle,
      titel: "Date Generator",
      beschrijving:
        "Geen idee wat te doen? Vul je voorkeuren in en krijg het perfecte date-idee op maat.",
      kleur: "goud",
      link: "/generator",
    },
    {
      icon: MapPin,
      titel: "Ontdek per Stad",
      beschrijving:
        "Bekijk de leukste date-activiteiten bij jou in de buurt. Van Amsterdam tot Maastricht.",
      kleur: "navy",
      link: "/steden",
    },
    {
      icon: BookOpen,
      titel: "ABC Date Ideeën",
      beschrijving:
        "Van A tot Z inspiratie voor jullie volgende date. Nooit meer zonder ideeën!",
      kleur: "coral",
      link: "/abc",
    },
    {
      icon: Sparkles,
      titel: "Date Roulette",
      beschrijving:
        "Draai aan het wiel en doe wat eruit komt — geen excuses! Perfect voor spontane stellen.",
      kleur: "goud",
      link: "/roulette",
    },
    {
      icon: Gift,
      titel: "Cadeau Geven",
      beschrijving:
        "Verras je partner met een date-ervaring cadeau. Digitaal of fysiek, altijd raak.",
      kleur: "navy",
      link: "/shop",
    },
  ];

  const kleurMap: Record<string, string> = {
    coral: "bg-coral-50 text-coral-500",
    goud: "bg-goud-50 text-goud-600",
    navy: "bg-navy-50 text-navy-400",
  };

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-navy-500 mb-4">
            Alles voor de perfecte date
          </h2>
          <p className="text-lg text-navy-500/60 max-w-2xl mx-auto">
            Of je nu iets wilt kopen, ontdekken of laten verrassen — wij hebben
            het voor je geregeld.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <Link
              key={feature.titel}
              href={feature.link}
              className="group bg-warmwit rounded-2xl p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-transparent hover:border-coral-100"
            >
              <div
                className={`w-14 h-14 rounded-xl ${
                  kleurMap[feature.kleur]
                } flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
              >
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-display font-bold text-navy-500 mb-3">
                {feature.titel}
              </h3>
              <p className="text-navy-500/60 mb-4">{feature.beschrijving}</p>
              <span className="text-coral-500 text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                Ontdekken <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================
// POPULAIRE PRODUCTEN PREVIEW
// ============================================
function PopulaireProducten() {
  const { producten, laden } = useProducten();

  const badgeKleur: Record<string, string> = {
    Bestseller: "bg-coral-500 text-white",
    Nieuw: "bg-goud-500 text-white",
    Populair: "bg-navy-400 text-white",
    Aanbieding: "bg-green-500 text-white",
  };

  // Toon top 3 producten (hoogste rating of eerste 3)
  const topProducten = producten
    .filter((p) => p.badge)
    .slice(0, 3);

  if (laden) {
    return (
      <section className="py-20 px-4 bg-warmwit">
        <div className="max-w-7xl mx-auto flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 text-coral-500 animate-spin" />
        </div>
      </section>
    );
  }

  if (topProducten.length === 0) return null;

  return (
    <section className="py-20 px-4 bg-warmwit">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-navy-500 mb-4">
            Populaire Date Ervaringen
          </h2>
          <p className="text-lg text-navy-500/60 max-w-2xl mx-auto">
            Onze best verkochte date-avonden. Direct te downloaden na bestelling.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {topProducten.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative h-48 bg-gradient-to-br from-navy-500 to-navy-600 flex items-center justify-center">
                <Gift className="w-16 h-16 text-white/20" />
                {product.badge && (
                  <span
                    className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium ${
                      badgeKleur[product.badge] || "bg-coral-500 text-white"
                    }`}
                  >
                    {product.badge}
                  </span>
                )}
                <button className="absolute top-4 right-4 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/40 transition-colors">
                  <Heart className="w-4 h-4 text-white" />
                </button>
              </div>

              <div className="p-6">
                <span className="text-xs font-medium text-coral-500 uppercase tracking-wider">
                  {product.categorie}
                </span>
                <h3 className="text-lg font-display font-bold text-navy-500 mt-1 mb-2">
                  {product.naam}
                </h3>
                <p className="text-sm text-navy-500/60 mb-4">
                  {product.beschrijving}
                </p>

                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-goud-500 fill-goud-500" />
                    <span className="text-sm font-medium text-navy-500">
                      {product.rating}
                    </span>
                  </div>
                  <span className="text-sm text-navy-500/40">
                    ({product.reviews} reviews)
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-navy-500">
                    €{product.prijs.toFixed(2)}
                  </span>
                  <Link href="/shop" className="bg-coral-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-coral-600 transition-colors">
                    In winkelmand
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-coral-500 font-medium hover:gap-3 transition-all"
          >
            Bekijk alle producten <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

// ============================================
// HOE HET WERKT
// ============================================
function HoeHetWerkt() {
  const stappen = [
    {
      nummer: "01",
      titel: "Kies je ervaring",
      beschrijving:
        "Blader door onze shop of gebruik de Date Generator om het perfecte idee te vinden.",
      icon: Sparkles,
    },
    {
      nummer: "02",
      titel: "Bestel & ontvang direct",
      beschrijving:
        "Betaal veilig met iDEAL of creditcard. Je ontvangt je date-pakket direct per e-mail.",
      icon: ShoppingBag,
    },
    {
      nummer: "03",
      titel: "Geniet van jullie avond",
      beschrijving:
        "Print de materialen, zet de sfeer en beleef samen een onvergetelijke date night.",
      icon: Heart,
    },
  ];

  return (
    <section className="py-20 px-4 bg-navy-500">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">
            Hoe het werkt
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            In 3 simpele stappen naar de perfecte date avond.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stappen.map((stap, index) => (
            <div key={stap.nummer} className="relative text-center">
              {index < stappen.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-coral-500/50 to-transparent" />
              )}

              <div className="w-24 h-24 bg-coral-500/10 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                <stap.icon className="w-10 h-10 text-coral-400" />
                <span className="absolute -top-2 -right-2 w-8 h-8 bg-goud-500 rounded-full flex items-center justify-center text-sm font-bold text-white">
                  {stap.nummer}
                </span>
              </div>

              <h3 className="text-xl font-display font-bold text-white mb-3">
                {stap.titel}
              </h3>
              <p className="text-white/60 max-w-xs mx-auto">
                {stap.beschrijving}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================
// REVIEWS / SOCIAL PROOF
// ============================================
function Reviews() {
  const reviews = [
    {
      naam: "Sophie & Thomas",
      tekst: "De moord-mysterie avond was ZO leuk! We hebben de hele avond gelachen en gepuzzeld. Echt een aanrader voor stellen die iets anders willen.",
      rating: 5,
      product: "Moord-Mysterie: Het Laatste Diner",
    },
    {
      naam: "Lisa & Mark",
      tekst: "Eindelijk een site die begrijpt dat je soms gewoon niet weet wat je wilt doen. De Date Generator gaf ons het perfecte idee!",
      rating: 5,
      product: "Date Generator",
    },
    {
      naam: "Emma & Daan",
      tekst: "We doen elke week een challenge uit het 52-weken pakket. Het houdt onze relatie fris en we ontdekken steeds nieuwe dingen samen.",
      rating: 5,
      product: "52 Weken Date Challenges",
    },
  ];

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-navy-500 mb-4">
            Wat stellen zeggen
          </h2>
          <p className="text-lg text-navy-500/60 max-w-2xl mx-auto">
            Meer dan 500 stellen gingen je voor. Dit vinden zij ervan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div
              key={review.naam}
              className="bg-warmwit rounded-2xl p-8 relative"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-goud-500 fill-goud-500"
                  />
                ))}
              </div>

              <p className="text-navy-500/80 mb-6 italic">
                &ldquo;{review.tekst}&rdquo;
              </p>

              <div>
                <p className="font-bold text-navy-500">{review.naam}</p>
                <p className="text-sm text-coral-500">{review.product}</p>
              </div>

              <div className="absolute top-6 right-8 text-6xl font-display text-coral-100 leading-none">
                &ldquo;
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================
// CTA SECTION
// ============================================
function CTA() {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-coral-500 to-coral-600 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-goud-500/10 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <Heart className="w-12 h-12 text-white/30 fill-white/30 mx-auto mb-6" />
        <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">
          Klaar voor jullie volgende date?
        </h2>
        <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto">
          Of je nu een complete date-avond wilt kopen of gewoon inspiratie zoekt
          — bij DateNights vind je het allemaal.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/shop"
            className="bg-white text-coral-500 px-8 py-4 rounded-full text-lg font-medium hover:bg-warmwit transition-all hover:scale-105 flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-5 h-5" />
            Bekijk de Shop
          </Link>
          <Link
            href="/generator"
            className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-white/20 transition-all border border-white/30 flex items-center justify-center gap-2"
          >
            <Shuffle className="w-5 h-5" />
            Gratis Date Generator
          </Link>
        </div>
      </div>
    </section>
  );
}

// ============================================
// FOOTER
// ============================================
function Footer() {
  return (
    <footer className="bg-navy-500 text-white/60 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Heart className="w-6 h-6 text-coral-500 fill-coral-500" />
              <span className="text-lg font-display font-bold text-white">
                DateNights
              </span>
            </div>
            <p className="text-sm">
              Maak van elke avond een onvergetelijke date. Unieke ervaringen,
              slimme tools en inspiratie voor stellen door heel Nederland.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/shop" className="hover:text-coral-400 transition-colors">
                  Alle producten
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-coral-400 transition-colors">
                  Moord-Mysteries
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-coral-400 transition-colors">
                  Escape Rooms
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-coral-400 transition-colors">
                  Date Challenges
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Ontdekken</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/generator" className="hover:text-coral-400 transition-colors">
                  Date Generator
                </Link>
              </li>
              <li>
                <Link href="/abc" className="hover:text-coral-400 transition-colors">
                  ABC Dates
                </Link>
              </li>
              <li>
                <Link href="/roulette" className="hover:text-coral-400 transition-colors">
                  Date Roulette
                </Link>
              </li>
              <li>
                <Link href="/steden" className="hover:text-coral-400 transition-colors">
                  Ontdek per stad
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Over ons</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/over" className="hover:text-coral-400 transition-colors">
                  Ons verhaal
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-coral-400 transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-coral-400 transition-colors">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/voorwaarden" className="hover:text-coral-400 transition-colors">
                  Algemene voorwaarden
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm">
            © 2026 DateNights. Alle rechten voorbehouden.
          </p>
          <div className="flex items-center gap-4">
            <Users className="w-5 h-5 text-white/40" />
            <span className="text-sm">500+ tevreden stellen</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ============================================
// MAIN PAGE
// ============================================
export default function Home() {
  return (
    <main>
<Navbar transparant />
      <Hero />
      <Features />
      <PopulaireProducten />
      <HoeHetWerkt />
      <Reviews />
      <CTA />
      <Footer />
    </main>
  );
}
