// app/[locale]/page.tsx
// 5 déc. 2026 — page serveur mince : l'accueil client vit dans components/HomeClient.tsx
// (un composant "use client" ne peut pas exporter generateMetadata).
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import HomeClient from "@/components/HomeClient";
import { buildAlternates } from "@/lib/seo";
import { routing } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const alternates = buildAlternates("/", locale);

  // Français : on garde le titre / la description par défaut de app/metadata.ts.
  if (locale === routing.defaultLocale) return { alternates };

  const t = await getTranslations({ locale, namespace: "accueil" });
  return {
    title: { absolute: t("titre") },
    description: t("description"),
    alternates,
  };
}

export default function Page() {
  return <HomeClient />;
}
