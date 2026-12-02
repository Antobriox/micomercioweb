import { ShoppingBag } from "lucide-react";
import type { Metadata } from "next";

import { CategoryDirectory } from "../../../components/storefront/category-directory";
import { Breadcrumbs } from "../../../components/storefront/layout";
import { StorefrontBanner } from "../../../components/storefront/storefront-banner";
import { Notice, TextLink } from "../../../components/ui/primitives";
import { storefrontCategoryLabel } from "../../../lib/commercial/editorial-category";
import { getStorefrontCatalog } from "../../../lib/server/commercial/storefront";

export const metadata: Metadata = { title: "Categorías" };
export const dynamic = "force-dynamic";

const demoImages: ReadonlyMap<string, string> = new Map([
  ["despensa", "/demo/categoria-despensa.webp"],
  ["bebidas", "/demo/categoria-bebidas.webp"],
]);

export default async function CategoriesPage() {
  const catalog = await getStorefrontCatalog();
  const products = "records" in catalog ? catalog.records : [];
  const simulated = "source" in catalog && catalog.source === "simulated";
  const categories = [...new Set(products.map((product) => product.categoryId))].map((id) => {
    const illustration = products.find((product) => product.categoryId === id && product.editorial?.photos.length)?.editorial?.photos[0];
    return {
      id,
      label: storefrontCategoryLabel(products, id),
      image: illustration?.src ?? (simulated ? demoImages.get(id) : undefined),
      featured: products.some((product) => product.categoryId === id && product.editorial?.featured)
        || (simulated && demoImages.has(id)),
    };
  });
  return (
    <main className="mx-auto max-w-[96rem] space-y-5 px-4 py-5 sm:px-7 lg:px-10">
      <Breadcrumbs links={[{ label: "Categorías" }]} />
      <StorefrontBanner id="categories-title" title="Categorías" description="Explora el surtido y encuentra lo que necesitas para tu hogar."
        icon={<ShoppingBag className="hidden size-12 shrink-0 sm:block" strokeWidth={1.7} aria-hidden="true" />} />
      {catalog.state === "stale" ? <Notice tone="warning">Datos del catálogo desactualizados.</Notice>
        : simulated && <p className="text-xs font-semibold text-muted">Categorías de demostración.</p>}
      {"records" in catalog ? <CategoryDirectory categories={categories} /> : (
        <Notice tone="error">El catálogo no está disponible. <TextLink href="/categorias">Volver a intentar</TextLink></Notice>
      )}
    </main>
  );
}
