import { ArrowLeft, ArrowRight, Heart } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CatalogProductCards } from "../../../../components/storefront/catalog-product-cards";
import { FavoriteButton } from "../../../../components/storefront/favorite-button";
import { Breadcrumbs, StorePage } from "../../../../components/storefront/layout";
import { ProductPurchase } from "../../../../components/storefront/product-purchase";
import { Notice, TextLink } from "../../../../components/ui/primitives";
import { categoryName } from "../../../../lib/commercial/catalog";
import { demoEditorial } from "../../../../lib/commercial/demo-editorial";
import { recommendProducts } from "../../../../lib/commercial/recommendations";
import { readSearchReturn } from "../../../../lib/commercial/search";
import { getCurrentAccount } from "../../../../lib/server/account";
import { getStorefrontCatalog } from "../../../../lib/server/commercial/storefront";

export default async function ProductPage({ params, searchParams }: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ volver?: string | string[] }>;
}) {
  const [{ slug }, { volver }, catalog, account] = await Promise.all([params, searchParams, getStorefrontCatalog(), getCurrentAccount()]);
  if (!("records" in catalog)) {
    return <StorePage title="Producto no disponible"><Notice tone="error">El catálogo no está disponible.</Notice><TextLink href="/catalogo">Volver al catálogo</TextLink></StorePage>;
  }
  const product = catalog.records.find((record) => record.slug === slug);
  if (!product) notFound();

  const simulated = catalog.source === "simulated";
  const canAdd = catalog.state === "available";
  const demo = simulated ? demoEditorial(product.id) : undefined;
  const photos = product.editorial?.photos.length ? product.editorial.photos : demo?.photos ?? [];
  const description = product.editorial?.description ?? demo?.description;
  const related = canAdd ? recommendProducts(product, catalog.records) : [];
  const favorites = account && await account.client.from("favorites").select("product_id").eq("user_id", account.id)
    .in("product_id", [product.id, ...related.map(({ id }) => id)]);
  const saved = new Set(favorites ? favorites.data?.map(({ product_id }) => product_id) : []);
  const category = { label: product.editorial?.categoryTitle ?? categoryName(product.categoryId),
    href: `/catalogo?categoria=${encodeURIComponent(product.categoryId)}` };
  const returnUrl = readSearchReturn(volver);
  const favorite = account ? favorites && (favorites.error
    ? <p className="text-sm text-muted">Tus favoritos no están disponibles.</p>
    : <FavoriteButton productId={product.id} saved={saved.has(product.id)} compact />)
    : <Link href={{ pathname: "/acceso", query: { volver: `/producto/${slug}` } }} aria-label="Inicia sesión para guardar en favoritos"
        className="grid size-11 place-items-center rounded-xl border border-slate-200 bg-canvas text-brand hover:text-accent"><Heart size={22} aria-hidden="true" /></Link>;

  return (
    <main className="mx-auto max-w-[96rem] bg-white px-4 py-5 sm:px-7 lg:px-10">
      <Breadcrumbs className="mb-4" links={[{ label: "Catálogo", href: "/catalogo" }, category, { label: product.name }]} />
      {returnUrl && <TextLink className="mb-2 gap-2" href={returnUrl}><ArrowLeft size={18} aria-hidden="true" />Volver a resultados</TextLink>}
      {catalog.state === "stale" ? <div className="mb-4"><Notice tone="warning">Datos desactualizados. La compra de esta presentación no está disponible.</Notice></div>
        : simulated && <p className="mb-3 text-xs font-semibold text-muted">Producto de demostración.</p>}
      <ProductPurchase key={product.id} title={product.name} brand={product.brand} category={category} favorite={favorite}
        variants={product.variants} photos={photos} canAdd={canAdd} signedIn={!!account} />
      <div className={`mt-8 grid items-start gap-5 ${related.length ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]" : ""}`}>
        <section aria-labelledby="product-description" className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 bg-canvas px-5">
            <h2 id="product-description" className="inline-block border-b-4 border-accent py-3 text-base font-extrabold text-accent">Descripción</h2>
          </div>
          <p className="whitespace-pre-line p-5 text-sm sm:text-base">{description ?? "Descripción no disponible."}</p>
        </section>
        {related.length > 0 && <section aria-labelledby="related-products" className="min-w-0">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-x-4">
            <h2 id="related-products" className="text-xl font-extrabold text-brand sm:text-2xl">Productos relacionados</h2>
            <Link href={category.href} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-accent underline-offset-4 hover:underline">Ver más <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <CatalogProductCards products={related} saved={saved} signedIn={!!account && !!favorites && !favorites.error}
            simulated={simulated} canAdd={canAdd} list={false} compact />
        </section>}
      </div>
    </main>
  );
}
