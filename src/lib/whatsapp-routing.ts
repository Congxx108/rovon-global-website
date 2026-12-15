import { randomInt } from "node:crypto";

export const SUPPORTED_WA_LANGS = ["en", "es", "ar", "ru"] as const;
export type WaLang = (typeof SUPPORTED_WA_LANGS)[number];
export type WaPoolName = "primary" | "rotation";

export interface WaRouteConfig {
  lang: WaLang;
  label: string;
  defaultMessage: string;
  envPoolKey: "WA_POOL_EN" | "WA_POOL_ES" | "WA_POOL_AR" | "WA_POOL_RU";
}

/**
 * Default WhatsApp number pools (digits only, E.164 without leading "+").
 * Override at runtime via Vercel Environment Variables for 30-second hot-swapping
 * without changing any public social bio, QR code, or video description link.
 *
 * - WA_POOL_PRIMARY: High-trust primary line(s) for organic website & returning VIPs.
 * - WA_POOL_ROTATION: Full load-balanced rotation pool (3 Cason + 1 Camila).
 * - WA_POOL_EN / ES / AR / RU: Optional per-language pool override.
 * - WA_POOL_DISABLED: Comma-separated emergency blocklist removed from every pool.
 */
const DEFAULT_PRIMARY_POOL = ["8615302605504"];
const DEFAULT_ROTATION_POOL = [
  "8615302605504", // Cason (Primary 153)
  "8617378108570", // Camila
  "8619334439592", // Cason
  "8613376496014", // Cason
];

export const WA_ROUTE_CONFIGS: Record<WaLang, WaRouteConfig> = {
  en: {
    lang: "en",
    label: "English",
    defaultMessage:
      "Hi ROVON Global, I'm interested in wholesale bags (MOQ 100 pcs). Please share your latest catalog.",
    envPoolKey: "WA_POOL_EN",
  },
  es: {
    lang: "es",
    label: "Spanish",
    defaultMessage:
      "Hola ROVON Global, me interesan sus bolsos al por mayor (MOQ 100 piezas). Por favor envíenme su catálogo actualizado.",
    envPoolKey: "WA_POOL_ES",
  },
  ar: {
    lang: "ar",
    label: "Arabic",
    defaultMessage:
      "مرحباً ROVON Global، أنا مهتم بشراء الحقائب بالجملة (الحد الأدنى 100 قطعة). يرجى إرسال أحدث كتالوج.",
    envPoolKey: "WA_POOL_AR",
  },
  ru: {
    lang: "ru",
    label: "Russian",
    defaultMessage:
      "Здравствуйте, ROVON Global! Интересуют сумки оптом (MOQ от 100 шт.). Отправьте, пожалуйста, актуальный каталог.",
    envPoolKey: "WA_POOL_RU",
  },
};

const ORGANIC_SOURCES = new Set(["site", "web", "website", "vip", "returning", "organic"]);

export function isSupportedWaLang(value: string): value is WaLang {
  return (SUPPORTED_WA_LANGS as readonly string[]).includes(value);
}

function parseNumberList(raw: string | undefined): string[] {
  if (!raw) return [];
  const seen = new Set<string>();
  const cleaned: string[] = [];

  for (const token of raw.split(/[\s,;]+/)) {
    const digits = token.replace(/\D/g, "");
    if (digits.length >= 8 && digits.length <= 16 && !seen.has(digits)) {
      seen.add(digits);
      cleaned.push(digits);
    }
  }

  return cleaned;
}

function getDisabledNumbers(): Set<string> {
  return new Set(parseNumberList(process.env.WA_POOL_DISABLED));
}

function filterActive(numbers: string[], disabled: Set<string>): string[] {
  return numbers.filter((num) => !disabled.has(num));
}

export function resolveWaPool(
  lang: WaLang,
  requestedPool: string | null,
  source: string | null,
): { pool: WaPoolName; candidates: string[] } {
  const disabled = getDisabledNumbers();
  const normalizedPool = requestedPool?.trim().toLowerCase() ?? "";
  const normalizedSource = source?.trim().toLowerCase() ?? "";

  const wantsPrimary =
    normalizedPool === "primary" ||
    normalizedPool === "organic" ||
    (normalizedPool === "" && ORGANIC_SOURCES.has(normalizedSource));

  const configuredPrimary = parseNumberList(process.env.WA_POOL_PRIMARY);
  const primaryBase = configuredPrimary.length > 0 ? configuredPrimary : DEFAULT_PRIMARY_POOL;

  if (wantsPrimary) {
    const activePrimary = filterActive(primaryBase, disabled);
    if (activePrimary.length > 0) {
      return { pool: "primary", candidates: activePrimary };
    }
  }

  const langOverride = parseNumberList(process.env[WA_ROUTE_CONFIGS[lang].envPoolKey]);
  const configuredRotation = parseNumberList(process.env.WA_POOL_ROTATION);
  const rotationBase =
    langOverride.length > 0
      ? langOverride
      : configuredRotation.length > 0
        ? configuredRotation
        : DEFAULT_ROTATION_POOL;

  const activeRotation = filterActive(rotationBase, disabled);
  if (activeRotation.length > 0) {
    return { pool: "rotation", candidates: activeRotation };
  }

  const activePrimaryFallback = filterActive(primaryBase, disabled);
  if (activePrimaryFallback.length > 0) {
    return { pool: "primary", candidates: activePrimaryFallback };
  }

  return { pool: "primary", candidates: DEFAULT_PRIMARY_POOL };
}

export function pickWaDestination(options: {
  lang: WaLang;
  requestedPool?: string | null;
  source?: string | null;
  customText?: string | null;
}): {
  pool: WaPoolName;
  phoneNumber: string;
  message: string;
  destinationUrl: string;
  poolSize: number;
} {
  const { pool, candidates } = resolveWaPool(
    options.lang,
    options.requestedPool ?? null,
    options.source ?? null,
  );

  const selectedIndex = candidates.length === 1 ? 0 : randomInt(0, candidates.length);
  const phoneNumber = candidates[selectedIndex];

  const trimmedCustom = options.customText?.trim().slice(0, 300);
  const message =
    trimmedCustom && trimmedCustom.length > 0
      ? trimmedCustom
      : WA_ROUTE_CONFIGS[options.lang].defaultMessage;

  const destinationUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return {
    pool,
    phoneNumber,
    message,
    destinationUrl,
    poolSize: candidates.length,
  };
}
