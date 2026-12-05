import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/site";
import { getLocale, getTranslations } from "next-intl/server";
import { buildAlternates, cleanMetaText } from "@/lib/seo";
import { getApp, appPath, LOCALES, type Lang } from "@/lib/appRelease";

import { AppHero } from "@/components/apps/AppHero";
import { AppFeatures } from "@/components/apps/AppFeatures";
import { AppSteps } from "@/components/apps/AppSteps";
import { AppSafety } from "@/components/apps/AppSafety";
import { AppFAQ } from "@/components/apps/AppFAQ";
import { AppSchema } from "@/components/apps/AppSchema";

const app = getApp("prixmalin");

// 5 déc. 2026 — SEO multilingue : canonical auto-référent + hreflang (avant : canonical FR
// pour les 5 langues). FR garde ses textes d'origine ; les autres langues prennent les clés
// applications.prixmalin_titre / _description (déjà traduites sur les 5 locales).
// OG et Twitter restent dérivés des mêmes valeurs (zéro duplication, cf. BLOC 4 juillet).
const FR = {
  title: "PrixMalin — Application Android",
  description: "PrixMalin est un outil de recherche de produits local et web au Canada. Gratuit, disponible sur Google Play.",
  ogTitle: "PrixMalin — Application Android",
  ogDesc: "Outil de recherche de produits local et web au Canada. Gratuit sur Google Play.",
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const lang: Lang = (LOCALES as readonly string[]).includes(locale) ? (locale as Lang) : "fr";

  let { title, description, ogTitle, ogDesc } = FR;
  if (lang !== "fr") {
    const t = await getTranslations({ locale: lang, namespace: "applications" });
    title = ogTitle = cleanMetaText(t("prixmalin_titre"));
    description = ogDesc = cleanMetaText(t("prixmalin_description"));
  }

  const url = absoluteUrl(appPath(app, lang));
  return {
    title,
    description,
    alternates: buildAlternates(`/applications/${app.slug}`, lang),
    openGraph: {
      title: ogTitle,
      description: ogDesc,
      url,
      type: "website",
      images: [absoluteUrl(app.logo)],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDesc,
      images: [absoluteUrl(app.logo)],
    },
  };
}

export default async function PrixMalinAppPage() {
  const locale = await getLocale();
  const lang = (LOCALES as readonly string[]).includes(locale)
    ? (locale as Lang)
    : "en";
  return (
    <main>
      <AppSchema app={app} lang={lang} />
      <AppHero app={app} lang={lang} />
      <AppFeatures lang={lang} />
      <AppSteps lang={lang} />
      <AppSafety app={app} lang={lang} />
      <AppFAQ lang={lang} />
    </main>
  );
}
