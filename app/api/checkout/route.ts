import { NextRequest, NextResponse } from "next/server";
import { createMollieClient } from "@mollie/api-client";
import { createServerClient } from "@/lib/supabase-server";

export async function POST(request: NextRequest) {
  try {
    const { email, productenIds } = await request.json() as {
      email: string;
      productenIds: string[];
    };

    if (!email || !email.includes("@") || !productenIds?.length) {
      return NextResponse.json({ error: "Ongeldige aanvraag" }, { status: 400 });
    }

    const supabase = createServerClient();

    // Prijzen server-side ophalen — nooit de client vertrouwen
    const { data: producten, error } = await supabase
      .from("producten")
      .select("id, naam, prijs")
      .in("id", productenIds)
      .eq("actief", true);

    if (error || !producten?.length) {
      return NextResponse.json({ error: "Producten niet gevonden" }, { status: 400 });
    }

    const totaal = producten.reduce((sum, p) => sum + p.prijs, 0);

    // Bestelling opslaan (status: pending)
    const { data: bestelling, error: bestellingError } = await supabase
      .from("bestellingen")
      .insert({
        email: email.toLowerCase().trim(),
        status: "pending",
        totaal,
        producten: producten.map((p) => ({ id: p.id, naam: p.naam, prijs: p.prijs })),
      })
      .select("id")
      .single();

    if (bestellingError || !bestelling) {
      console.error("Bestelling aanmaken:", bestellingError);
      return NextResponse.json({ error: "Bestelling aanmaken mislukt" }, { status: 500 });
    }

    // Mollie betaling aanmaken
    const mollie = createMollieClient({ apiKey: process.env.MOLLIE_API_KEY! });
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL!;

    const payment = await mollie.payments.create({
      amount: { currency: "EUR", value: totaal.toFixed(2) },
      description: `DateNights – ${producten.map((p) => p.naam).join(", ")}`,
      redirectUrl: `${siteUrl}/checkout/succes?order_id=${bestelling.id}`,
      webhookUrl: `${siteUrl}/api/mollie/webhook`,
      metadata: { order_id: bestelling.id },
    });

    // Mollie payment ID koppelen aan bestelling
    await supabase
      .from("bestellingen")
      .update({ mollie_payment_id: payment.id })
      .eq("id", bestelling.id);

    return NextResponse.json({ checkoutUrl: payment.getCheckoutUrl() });
  } catch (err) {
    console.error("Checkout fout:", err);
    return NextResponse.json({ error: "Interne fout" }, { status: 500 });
  }
}
