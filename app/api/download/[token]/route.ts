import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase-server";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ token: string }> }
) {
  const { token } = await params;

  const supabase = createServerClient();

  const { data: tokenData, error } = await supabase
    .from("download_tokens")
    .select("*")
    .eq("token", token)
    .single();

  if (error || !tokenData) {
    return new NextResponse("Link niet geldig", { status: 404 });
  }

  if (tokenData.keer_gebruikt >= tokenData.max_gebruik) {
    return new NextResponse("Download limiet bereikt (max 5x)", { status: 403 });
  }

  if (new Date(tokenData.verloopt_op) < new Date()) {
    return new NextResponse("Link verlopen (geldig 30 dagen na aankoop)", { status: 410 });
  }

  // Gebruik tellen vóór de redirect (race condition acceptabel bij kleine volumes)
  await supabase
    .from("download_tokens")
    .update({ keer_gebruikt: tokenData.keer_gebruikt + 1 })
    .eq("token", token);

  // Tijdelijk gesigneerde URL vanuit Supabase Storage (30 minuten geldig)
  const { data: signed } = await supabase.storage
    .from("producten")
    .createSignedUrl(tokenData.bestand_pad, 1800);

  if (!signed?.signedUrl) {
    return new NextResponse("Bestand tijdelijk niet beschikbaar", { status: 503 });
  }

  return NextResponse.redirect(signed.signedUrl);
}
