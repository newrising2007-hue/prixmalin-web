import { getAllProducts } from "@/lib/products";
import { getTranslations } from "next-intl/server";
import AdblockBanner from "@/components/AdblockBanner";
import ProduitsClient from "@/components/ProduitsClient";
import type { Metadata } from "next";
import { buildAlternates, cleanMetaText } from "@/lib/seo";

// 5 déc. 2026 — SEO : titre/description dans la langue de la page + canonical auto-référent
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "produits" });
  return {
    title: cleanMetaText(t("titre")),
    description: cleanMetaText(t("description")),
    alternates: buildAlternates("/produits", locale),
  };
}

const CATEGORY_SLUGS = ["toutes","audio","souris","claviers","manettes","accessoires","chaises","ecrans","boitiers","video"];

export default async function ProduitsPage({ params }: { params: Promise<{ locale: string }> }) {
// Fonction principale qui affiche la page des produits en récupérant les produits et les traductions
  const { locale } = await params;
  const products = getAllProducts();
  const t = await getTranslations({ locale, namespace: "produits" });

// Initialisation des labels de traduction utilisés dans la page
  const labels: Record<string, string> = {
    toutes: t("toutes"),
    compteur: t("compteur"),
    compteur_pluriel: t("compteur_pluriel"),
    voir_fiche: t("voir_fiche"),
    voir_amazon: t("voir_amazon"),
    verifie_le: t("verifie_le"),
    image_bientot: t("image_bientot"),
    ...Object.fromEntries(CATEGORY_SLUGS.filter(s => s !== "toutes").map(s => [`cat_${s}`, t(`cat_${s}` as any)])),
    badge_meilleur_vendeur: t("badge_meilleur_vendeur" as any),
    badge_nouveau: t("badge_nouveau" as any),
    badge_deal_du_jour: t("badge_deal_du_jour" as any),
    badge_coupon: t("badge_coupon" as any),
    badge_coupon_info: t("badge_coupon_info" as any),
    badge_prime: t("badge_prime" as any),
    badge_prime_info: t("badge_prime_info" as any),
    badge_reconditionne: t("badge_reconditionne" as any),
  };
// Rendu JSX principal de la page des produits, incluant l'en-tête et les produits filtrés

  return (
    <main className="max-w-5xl mx-auto px-4 py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">{t("titre")}</h1>
        <p className="mt-2 text-black/70">{t("description")}</p>
        <AdblockBanner message={t("adblock")} />
      </header>
      <ProduitsClient products={products} categorySlugs={CATEGORY_SLUGS} labels={labels} locale={locale} />
    </main>
  );
}
