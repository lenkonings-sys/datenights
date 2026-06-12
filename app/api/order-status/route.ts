import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase-server";

export async function GET(request: NextRequest) {
  const orderId = request.nextUrl.searchParams.get("order_id");

  if (!orderId) {
    return NextResponse.json({ error: "Geen order_id" }, { status: 400 });
  }

  const supabase = createServerClient();

  const { data: bestelling } = await supabase
    .from("bestellingen")
    .select("id, status, email")
    .eq("id", orderId)
    .single();

  if (!bestelling) {
    return NextResponse.json({ error: "Niet gevonden" }, { status: 404 });
  }

  if (bestelling.status !== "paid") {
    return NextResponse.json({ status: bestelling.status });
  }

  const { data: tokens } = await supabase
    .from("download_tokens")
    .select("token, product_naam, keer_gebruikt, max_gebruik, verloopt_op")
    .eq("bestelling_id", orderId);

  return NextResponse.json({
    status: bestelling.status,
    email: bestelling.email,
    tokens: tokens ?? [],
  });
}
