"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { Heart, Download, Loader2, CheckCircle, XCircle, AlertCircle, ExternalLink } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/navbar";
import { useSearchParams } from "next/navigation";

interface DownloadToken {
  token: string;
  product_naam: string;
  keer_gebruikt: number;
  max_gebruik: number;
  verloopt_op: string;
}

interface OrderStatus {
  status: string;
  email?: string;
  tokens?: DownloadToken[];
}

function SuccesInhoud() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order_id");
  const [order, setOrder] = useState<OrderStatus | null>(null);
  const [pogingen, setPogingen] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!orderId) return;

    const check = async () => {
      try {
        const res = await fetch(`/api/order-status?order_id=${orderId}`);
        const data: OrderStatus = await res.json();
        setOrder(data);

        if (data.status === "paid" || ["failed", "canceled", "expired"].includes(data.status)) {
          return;
        }

        // Betaling nog pending: opnieuw proberen (max 90 seconden)
        setPogingen((prev) => {
          const volgende = prev + 1;
          if (volgende < 45) {
            timerRef.current = setTimeout(check, 2000);
          }
          return volgende;
        });
      } catch {
        timerRef.current = setTimeout(check, 3000);
      }
    };

    check();
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [orderId]);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "";

  return (
    <main className="bg-warmwit min-h-screen">
      <Navbar />
      <div className="min-h-screen pt-24 pb-16 px-4 flex items-center justify-center">
        <div className="max-w-lg w-full">
          {!orderId && (
            <div className="text-center">
              <AlertCircle className="w-16 h-16 text-goud-500 mx-auto mb-4" />
              <h1 className="text-2xl font-display font-bold text-navy-500 mb-2">Ongeldige link</h1>
              <Link href="/shop" className="text-coral-500 font-medium hover:underline">Terug naar de shop</Link>
            </div>
          )}

          {orderId && !order && (
            <div className="text-center">
              <Loader2 className="w-12 h-12 text-coral-500 animate-spin mx-auto mb-4" />
              <h1 className="text-2xl font-display font-bold text-navy-500 mb-2">Betaling controleren...</h1>
              <p className="text-navy-500/60">Even geduld, we verwerken je bestelling.</p>
            </div>
          )}

          {order?.status === "pending" && pogingen >= 45 && (
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center">
              <AlertCircle className="w-12 h-12 text-goud-500 mx-auto mb-4" />
              <h1 className="text-2xl font-display font-bold text-navy-500 mb-2">Betaling in verwerking</h1>
              <p className="text-navy-500/60 mb-6">
                Je betaling wordt nog verwerkt. Controleer je e-mail — de downloadlinks worden daar naartoe gestuurd zodra alles bevestigd is.
              </p>
              <Link href="/" className="text-coral-500 font-medium hover:underline">Terug naar home</Link>
            </div>
          )}

          {order?.status === "pending" && pogingen < 45 && order && (
            <div className="text-center">
              <Loader2 className="w-12 h-12 text-coral-500 animate-spin mx-auto mb-4" />
              <h1 className="text-2xl font-display font-bold text-navy-500 mb-2">Betaling verwerken...</h1>
              <p className="text-navy-500/60">Bijna klaar!</p>
            </div>
          )}

          {(order?.status === "failed" || order?.status === "canceled" || order?.status === "expired") && (
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-red-100 text-center">
              <XCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
              <h1 className="text-2xl font-display font-bold text-navy-500 mb-2">Betaling mislukt</h1>
              <p className="text-navy-500/60 mb-6">
                De betaling is {order.status === "canceled" ? "geannuleerd" : order.status === "expired" ? "verlopen" : "mislukt"}. Probeer het opnieuw.
              </p>
              <Link href="/shop" className="bg-coral-500 text-white px-8 py-3 rounded-full font-medium hover:bg-coral-600 transition-colors">
                Terug naar shop
              </Link>
            </div>
          )}

          {order?.status === "paid" && (
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-green-100">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-10 h-10 text-green-500" />
                </div>
                <h1 className="text-2xl font-display font-bold text-navy-500 mb-1">Betaling geslaagd!</h1>
                <p className="text-navy-500/60 text-sm">Downloadlinks gestuurd naar {order.email}</p>
              </div>

              <div className="space-y-3 mb-6">
                <h2 className="font-display font-bold text-navy-500 text-sm uppercase tracking-wider">Jouw downloads</h2>
                {order.tokens?.map((token) => (
                  <div key={token.token} className="border border-gray-100 rounded-xl p-4 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-medium text-navy-500 text-sm">{token.product_naam}</p>
                      <p className="text-xs text-navy-500/40 mt-0.5">
                        {token.max_gebruik - token.keer_gebruikt}x resterend · verloopt {new Date(token.verloopt_op).toLocaleDateString("nl-NL")}
                      </p>
                    </div>
                    <a
                      href={`${siteUrl}/api/download/${token.token}`}
                      className="bg-coral-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-coral-600 transition-colors flex items-center gap-1.5 flex-shrink-0"
                    >
                      <Download className="w-4 h-4" /> Download
                    </a>
                  </div>
                ))}
              </div>

              <div className="bg-goud-50 rounded-xl p-4 text-center mb-6">
                <p className="text-sm text-goud-700">
                  <span className="font-bold">Let op:</span> sla de downloads op — links verlopen na 30 dagen en zijn max 5x te gebruiken.
                </p>
              </div>

              <div className="flex gap-3">
                <Link href="/" className="flex-1 border-2 border-navy-200 text-navy-500 py-3 rounded-full font-medium hover:bg-navy-50 transition-colors text-center">
                  <Heart className="w-4 h-4 inline mr-1" /> Naar home
                </Link>
                <Link href="/shop" className="flex-1 bg-coral-500 text-white py-3 rounded-full font-medium hover:bg-coral-600 transition-colors text-center flex items-center justify-center gap-1">
                  <ExternalLink className="w-4 h-4" /> Meer producten
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default function SuccesPage() {
  return (
    <Suspense fallback={
      <main className="bg-warmwit min-h-screen">
        <Navbar />
        <div className="min-h-screen pt-24 flex items-center justify-center">
          <Loader2 className="w-10 h-10 text-coral-500 animate-spin" />
        </div>
      </main>
    }>
      <SuccesInhoud />
    </Suspense>
  );
}
