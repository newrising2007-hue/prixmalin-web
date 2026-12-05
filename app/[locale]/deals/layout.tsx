// app/[locale]/deals/layout.tsx
// 5 déc. 2026 — SEO : metadata par langue (la page est "use client", d'où le layout).
// Avant : canonical "/deals" pour les 5 langues, aucun hreflang, titre en double
// (« Deals | PrixMalin | PrixMalin » — le template racine ajoutait un 2e suffixe).
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { buildAlternates, cleanMetaText } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "deals" });
  return {
    title: cleanMetaText(t("titre")),
    description: cleanMetaText(t("description")),
    alternates: buildAlternates("/deals", locale),
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default function DealsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
