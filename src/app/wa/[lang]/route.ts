import { NextRequest, NextResponse } from "next/server";
import { isSupportedWaLang, pickWaDestination } from "@/lib/whatsapp-routing";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const NO_CACHE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
  "CDN-Cache-Control": "no-store",
  "Vercel-CDN-Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow",
} as const;

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ lang: string }> },
) {
  const { lang: rawLang } = await context.params;
  const lang = rawLang.trim().toLowerCase();

  if (!isSupportedWaLang(lang)) {
    return NextResponse.json(
      { error: "Unsupported WhatsApp route language. Use /wa/en, /wa/es, /wa/ar, or /wa/ru." },
      { status: 404, headers: NO_CACHE_HEADERS },
    );
  }

  const { searchParams } = request.nextUrl;
  const source = searchParams.get("src") ?? searchParams.get("utm_source");
  const campaign = searchParams.get("c") ?? searchParams.get("campaign") ?? searchParams.get("utm_campaign");
  const requestedPool = searchParams.get("pool");
  const customText = searchParams.get("text");

  const selection = pickWaDestination({
    lang,
    requestedPool,
    source,
    customText,
  });

  console.info(
    JSON.stringify({
      event: "wa_redirect",
      lang,
      pool: selection.pool,
      poolSize: selection.poolSize,
      numberSuffix: selection.phoneNumber.slice(-4),
      src: source ?? "direct",
      campaign: campaign ?? null,
      country: request.headers.get("x-vercel-ip-country") ?? null,
    }),
  );

  return NextResponse.redirect(selection.destinationUrl, {
    status: 307,
    headers: NO_CACHE_HEADERS,
  });
}
