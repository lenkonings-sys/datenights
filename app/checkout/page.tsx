"use client";

import { useState } from "react";
import { ShoppingCart, Trash2, ArrowRight, Lock, Download, Printer, Gift, Loader2 } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/navbar";
import { useCart } from "@/lib/useCart";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const { cart, verwijderen, leegmaken, totaal } = useCart();
  const [email, setEmail] = useState("");
  const [laden, setLaden] = useState(false);
  const [fout, setFout] = useState("");
  const router = useRouter();

  const handleAfrekenen = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cart.length) return;
    setLaden(true);
    setFout("");

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          productenIds: cart.map((i) => i.id),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setFout(data.error || "Er ging iets mis. Probeer opnieuw.");
        return;
      }

      leegmaken();
      router.push(data.checkoutUrl);
    } catch {
      setFout("Verbindingsfout. Controleer je internet en probeer opnieuw.");
    } finally {
      setLaden(false);
    }
  };

  return (
    <main className="bg-warmwit min-h-screen">
      <Navbar />
      <div className="min-h-screen pt-24 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-display font-bold text-navy-500 mb-8">Afrekenen</h1>

          {cart.length === 0 ? (
            <div className="text-center py-20">
              <ShoppingCart className="w-16 h-16 text-navy-500/10 mx-auto mb-4" />
              <h2 className="text-2xl font-display font-bold text-navy-500 mb-2">Winkelmand leeg</h2>
              <p className="text-navy-500/60 mb-8">Voeg een product toe vanuit de shop.</p>
              <Link href="/shop" className="bg-coral-500 text-white px-8 py-3 rounded-full font-medium hover:bg-coral-600 transition-colors">
                Naar de shop
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              {/* Winkelmand */}
              <div className="lg:col-span-3 space-y-4">
                <h2 className="text-lg font-display font-bold text-navy-500 mb-4">
                  Jouw bestelling ({cart.length} {cart.length === 1 ? "product" : "producten"})
                </h2>

                {cart.map((item) => (
                  <div key={item.id} className="bg-white rounded-2xl p-5 flex items-center gap-4 shadow-sm border border-gray-100">
                    <div className="w-14 h-14 bg-gradient-to-br from-navy-500 to-navy-600 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Gift className="w-7 h-7 text-coral-400/60" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-medium text-coral-500 uppercase tracking-wider mb-0.5">{item.categorie}</p>
                      <h3 className="font-display font-bold text-navy-500">{item.naam}</h3>
                      <p className="text-xs text-navy-500/50 mt-1">Direct te downloaden na betaling</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-lg font-bold text-navy-500">€{item.prijs.toFixed(2)}</p>
                      <button
                        onClick={() => verwijderen(item.id)}
                        className="text-navy-500/30 hover:text-red-400 transition-colors mt-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}

                {/* USP balk */}
                <div className="grid grid-cols-3 gap-3 mt-6">
                  {[
                    { icon: Lock, tekst: "Veilig betalen" },
                    { icon: Download, tekst: "Direct download" },
                    { icon: Printer, tekst: "Print & speel" },
                  ].map((usp) => (
                    <div key={usp.tekst} className="bg-white rounded-xl p-3 text-center border border-gray-100">
                      <usp.icon className="w-5 h-5 text-coral-500 mx-auto mb-1" />
                      <span className="text-xs font-medium text-navy-500/70">{usp.tekst}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Betaalformulier */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
                  <h2 className="text-lg font-display font-bold text-navy-500 mb-6">Betalingsoverzicht</h2>

                  <div className="space-y-2 mb-4">
                    {cart.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="text-navy-500/70 truncate pr-2">{item.naam}</span>
                        <span className="text-navy-500 font-medium flex-shrink-0">€{item.prijs.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-gray-100 pt-4 mb-6">
                    <div className="flex justify-between">
                      <span className="font-bold text-navy-500">Totaal</span>
                      <span className="text-2xl font-bold text-navy-500">€{totaal.toFixed(2)}</span>
                    </div>
                    <p className="text-xs text-navy-500/40 mt-1">Incl. btw</p>
                  </div>

                  <form onSubmit={handleAfrekenen} className="space-y-4">
                    {fout && (
                      <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl text-sm">
                        {fout}
                      </div>
                    )}

                    <div>
                      <label className="block text-sm font-medium text-navy-500 mb-1">
                        E-mailadres
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jouw@email.nl"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-coral-500 text-sm"
                      />
                      <p className="text-xs text-navy-500/40 mt-1">Downloadlinks worden naar dit adres gestuurd</p>
                    </div>

                    <button
                      type="submit"
                      disabled={laden || !email}
                      className="w-full bg-coral-500 text-white py-4 rounded-xl font-medium hover:bg-coral-600 transition-colors disabled:opacity-50 flex items-center justify-center gap-2 text-lg"
                    >
                      {laden ? (
                        <><Loader2 className="w-5 h-5 animate-spin" /> Even geduld...</>
                      ) : (
                        <><Lock className="w-5 h-5" /> Veilig betalen <ArrowRight className="w-5 h-5" /></>
                      )}
                    </button>
                  </form>

                  <p className="text-center text-xs text-navy-500/40 mt-4 flex items-center justify-center gap-1">
                    <Lock className="w-3 h-3" /> Betaling via Mollie — iDEAL, creditcard, meer
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
