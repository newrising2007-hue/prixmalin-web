// lib/seo.ts
// 5 déc. 2026 — SEO multilingue : canonical auto-référent + hreflang des 5 langues.
// Même règle d'URL que app/sitemap.ts et la page produit : français sans préfixe
// (localePrefix "as-needed"), les autres langues préfixées (/en, /es, /ar, /zh).
// Google n'honore un hreflang que si chaque version se canonicalise elle-même.
import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { absoluteUrl } from "@/lib/site";

/** Chemin public d'une page dans une langue. `path` commence par "/" ("/" = accueil). */
export function localizedPath(path: string, locale: string): string {
  const p = path === "/" ? "" : path;
  if (locale === routing.defaultLocale) return p || "/";
  return `/${locale}${p}`;
}

export function localizedUrl(path: string, locale: string): string {
  return absoluteUrl(localizedPath(path, locale));
}

/** Bloc `alternates` complet : canonical de la page elle-même + hreflang fr/en/es/ar/zh + x-default (fr). */
export function buildAlternates(path: string, locale: string): NonNullable<Metadata["alternates"]> {
  return {
    canonical: localizedUrl(path, locale),
    languages: {
      ...Object.fromEntries(routing.locales.map((l) => [l, localizedUrl(path, l)])),
      "x-default": localizedUrl(path, routing.defaultLocale),
    },
  };
}

/** Retire émojis et drapeaux d'un texte i18n pour l'utiliser en <title> / meta. */
export function cleanMetaText(s: string): string {
  return s
    .replace(/[\p{Extended_Pictographic}\p{Regional_Indicator}️‍]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}
