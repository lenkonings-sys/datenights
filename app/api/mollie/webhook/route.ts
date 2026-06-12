import { NextRequest, NextResponse } from "next/server";
import { createMollieClient } from "@mollie/api-client";
import { createServerClient } from "@/lib/supabase-server";
import { randomUUID } from "crypto";

export async function POST(request: NextRequest) {
  try {
    const body = await request.formData();
    const molliePaymentId = body.get("id") as string | null;

    if (!molliePaymentId) {
      return new NextResponse("Bad request", { status: 400 });
    }

    const mollie = createMollieClient({ apiKey: process.env.MOLLIE_API_KEY! });

    // Verificatie: haal betalingsstatus op bij Mollie (nooit de body vertrouwen)
    const payment = await mollie.payments.get(molliePaymentId);

    const supabase = createServerClient();

    const { data: bestelling } = await supabase
      .from("bestellingen")
      .select("id, producten, status")
      .eq("mollie_payment_id", molliePaymentId)
      .single();

    if (!bestelling) {
      return new NextResponse("Not found", { status: 404 });
    }

    if (bestelling.status === "paid") {
      return new NextResponse("OK", { status: 200 });
    }

    if (payment.status === "paid") {
      await supabase
        .from("bestellingen")
        .update({ status: "paid", updated_at: new Date().toISOString() })
        .eq("id", bestelling.id);

      const expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + 30);

      const tokens = (bestelling.producten as { id: string; naam: string }[]).map((p) => ({
        token: randomUUID(),
        bestelling_id: bestelling.id,
        product_id: p.id,
        product_naam: p.naam,
        bestand_pad: `producten/${p.id}/download.pdf`,
        max_gebruik: 5,
        verloopt_op: expiresAt.toISOString(),
      }));

      await supabase.from("download_tokens").insert(tokens);
    } else if (["failed", "canceled", "expired"].includes(payment.status)) {
      await supabase
        .from("bestellingen")
        .update({ status: payment.status, updated_at: new Date().toISOString() })
        .eq("id", bestelling.id);
    }

    return new NextResponse("OK", { status: 200 });
  } catch (err) {
    console.error("Webhook fout:", err);
    return new NextResponse("Internal error", { status: 500 });
  }
}
