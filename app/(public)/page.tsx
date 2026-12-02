import { ArrowRight, CupSoda, Package, ShoppingBasket, ShoppingCart, Store } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { CatalogGrid } from "../../components/storefront/catalog-grid";
import { EditorialBanners } from "../../components/storefront/editorial-banners";
import { HomeHero } from "../../components/storefront/home-hero";
import { PageContent } from "../../components/storefront/page-content";
import { TextLink } from "../../components/ui/primitives";
import { storefrontCategoryLabel } from "../../lib/commercial/editorial-category";
import { activeBanners } from "../../lib/server/banners";
import { publishedPage } from "../../lib/server/cms";
import { getStorefrontCatalog } from "../../lib/server/commercial/storefront";
import { operation } from "../../lib/server/environment";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const content = await publishedPage("inicio");
  return { title: content?.seoTitle || content?.title || "Comisariato Mi Comercio", description: content?.seoDescription || undefined };
}

const orderSteps = [
  { title: "Pedido en línea", detail: "Elige tus productos", Icon: ShoppingCart },
  { title: "Lo preparamos", detail: "Nuestro equipo alista tu pedido", Icon: Package },
  { title: "Retira en tienda", detail: "Pasa por caja y paga tu compra", Icon: Store },
];

export default async function Home() {
  const [catalog, banners, content] = await Promise.all([getStorefrontCatalog(), activeBanners("home"), publishedPage("inicio")]);
  const products = "records" in catalog ? catalog.records : [];
  const categories = [...new Set(products.map(({ categoryId }) => categoryId))];
  const featured = products.filter(({ editorial }) => editorial?.featured).slice(0, 8);

  return (
    <main className="mx-auto max-w-[96rem] space-y-8 px-4 pb-10 pt-5 sm:px-7 lg:space-y-10 lg:px-10">
      <HomeHero title={content?.title} mode={operation.label} />
      <ol aria-label="Cómo funciona el retiro en tienda" className="grid gap-4 rounded-2xl bg-white p-5 sm:grid-cols-3 sm:divide-x sm:divide-slate-200 lg:px-10">
        {orderSteps.map(({ title, detail, Icon }) => (
          <li key={title} className="flex items-center gap-4 sm:px-3 lg:justify-center">
            <Icon className="size-8 shrink-0 text-accent lg:size-11" strokeWidth={1.7} aria-hidden="true" />
            <div><p className="font-display text-lg leading-tight font-extrabold text-brand">{title}</p><p className="text-sm text-muted">{detail}</p></div>
          </li>
        ))}
      </ol>
      {categories.length > 0 && (
        <section aria-labelledby="home-categories">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-x-6">
            <h2 id="home-categories" className="text-2xl font-extrabold text-brand sm:text-3xl">Categorías del catálogo</h2>
            <Link href="/categorias" className="inline-flex min-h-11 items-center gap-2 font-bold text-accent underline-offset-4 hover:underline">Ver todas <ArrowRight size={18} aria-hidden="true" /></Link>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {categories.map((id, index) => {
              const Icon = id === "bebidas" ? CupSoda : id === "despensa" ? ShoppingBasket : Package;
              return <li key={id}>
                <Link href={{ pathname: "/catalogo", query: { categoria: id } }} className="flex h-full min-h-28 flex-col items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-4 text-center font-display font-extrabold text-brand shadow-sm hover:border-brand">
                  <Icon size={34} strokeWidth={1.7} className={index % 2 === 0 ? "text-accent" : "text-brand"} aria-hidden="true" />
                  {storefrontCategoryLabel(products, id)}
                </Link>
              </li>;
            })}
          </ul>
        </section>
      )}
      {content && <PageContent content={content} slug="inicio" />}
      <EditorialBanners rows={banners} products={products} />
      {featured.length > 0 && <section aria-labelledby="featured-title">
        <h2 id="featured-title" className="mb-4 text-2xl font-bold">Productos destacados</h2>
        <CatalogGrid products={featured} simulated={("source" in catalog) && catalog.source === "simulated"} headingLevel={3} />
      </section>}
      <TextLink href="/diagnostico">Consultar entorno de prueba</TextLink>
    </main>
  );
}
