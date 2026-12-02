import { CupSoda, Grid2x2, LayoutGrid, List, Package, ShoppingBasket } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { CatalogFilterPanel } from "../../../components/storefront/catalog-filter-panel";
import { CatalogProductCards } from "../../../components/storefront/catalog-product-cards";
import { CatalogSort } from "../../../components/storefront/catalog-sort";
import { StorefrontBanner } from "../../../components/storefront/storefront-banner";
import { Breadcrumbs, StorePage } from "../../../components/storefront/layout";
import { Button, Notice, TextLink } from "../../../components/ui/primitives";
import { catalogPageSize, paginateCatalog } from "../../../lib/commercial/catalog";
import { storefrontCategoryLabel } from "../../../lib/commercial/editorial-category";
import { parseFilters, searchProducts, type SearchParameters } from "../../../lib/commercial/search";
import { getCurrentAccount } from "../../../lib/server/account";
import { getStorefrontCatalog } from "../../../lib/server/commercial/storefront";

export const metadata: Metadata = { title: "Catálogo" };

const ranges = [
  { id: "menos-de-1", label: "Menos de $1,00", min: 0, max: 99 },
  { id: "1-a-3", label: "$1,00–$2,99", min: 100, max: 299 },
  { id: "3-a-5", label: "$3,00–$4,99", min: 300, max: 499 },
  { id: "5-o-mas", label: "$5,00 o más", min: 500, max: Infinity },
];

export default async function CatalogPage({ searchParams }: { searchParams: Promise<SearchParameters> }) {
  const [query, catalog, account] = await Promise.all([searchParams, getStorefrontCatalog(), getCurrentAccount()]);
  if (!("records" in catalog)) return (
    <StorePage title="Catálogo"><Notice tone="error">El catálogo no está disponible.</Notice><TextLink href="/catalogo">Volver a intentar</TextLink></StorePage>
  );

  const filters = parseFilters({ categoria: query.categoria, orden: query.orden });
  const categories = [...new Set(catalog.records.map(({ categoryId }) => categoryId))];
  const picked = typeof query.precio === "string" ? [query.precio] : query.precio ?? [];
  const selected = ranges.filter(({ id }) => picked.includes(id));
  const { matches } = searchProducts(catalog.records, filters, selected);
  const { records, page, pages } = paginateCatalog(matches, query.pagina);
  const list = query.vista === "lista";
  const saved = new Set<string>();
  if (account && records.length) {
    const { data } = await account.client.from("favorites").select("product_id").eq("user_id", account.id)
      .in("product_id", records.map(({ id }) => id));
    data?.forEach(({ product_id }) => saved.add(product_id));
  }

  const current = new URLSearchParams();
  if (filters.categoria) current.set("categoria", filters.categoria);
  if (filters.orden !== "relevancia") current.set("orden", filters.orden);
  if (list) current.set("vista", "lista");
  for (const { id } of selected) current.append("precio", id);

  function href(changes: Record<string, string>) {
    const params = new URLSearchParams(current);
    for (const [key, value] of Object.entries(changes)) {
      if (value) params.set(key, value);
      else params.delete(key);
    }
    return params.size ? `/catalogo?${params}` : "/catalogo";
  }
  const sortFields = new URLSearchParams(current);
  sortFields.delete("orden");
  const first = (page - 1) * catalogPageSize + 1;
  const categoryTitle = filters.categoria && categories.includes(filters.categoria)
    ? storefrontCategoryLabel(catalog.records, filters.categoria) : "Todos los productos";

  return (
    <main className="mx-auto grid max-w-[96rem] items-start gap-5 px-4 py-5 sm:px-7 lg:grid-cols-[13rem_minmax(0,1fr)] lg:px-10 xl:grid-cols-[15rem_minmax(0,1fr)]">
      <Breadcrumbs className="lg:col-span-2" links={[{ label: "Catálogo" }]} />
      <StorefrontBanner id="catalog-title" title="Catálogo de productos"
        description="Explora el surtido y prepara tu pedido para retiro en tienda." className="lg:col-start-2 lg:row-start-2" />

      <aside aria-label="Categorías y filtros" className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:col-start-1 lg:row-start-2 lg:row-span-2">
        <nav aria-labelledby="catalog-categories">
          <h2 id="catalog-categories" className="mb-2 text-lg font-extrabold text-brand">Categorías</h2>
          <div className="flex flex-wrap gap-1 lg:grid">
            <Link href={href({ categoria: "" })} aria-current={!filters.categoria ? "page" : undefined}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2.5 text-sm font-semibold text-brand hover:bg-canvas aria-[current=page]:bg-accent/10 aria-[current=page]:text-accent">
              <LayoutGrid size={18} aria-hidden="true" /> Todas las categorías
            </Link>
            {categories.map((id) => {
              const Icon = id === "despensa" ? ShoppingBasket : id === "bebidas" ? CupSoda : Package;
              return <Link key={id} href={href({ categoria: id })} aria-current={id === filters.categoria ? "page" : undefined}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2.5 text-sm font-semibold text-brand hover:bg-canvas aria-[current=page]:bg-accent/10 aria-[current=page]:text-accent">
                <Icon size={18} aria-hidden="true" />{storefrontCategoryLabel(catalog.records, id)}
              </Link>;
            })}
          </div>
        </nav>

        <CatalogFilterPanel initiallyOpen={selected.length > 0}>
          <form action="/catalogo" className="space-y-3 pb-1">
            {filters.categoria && <input type="hidden" name="categoria" value={filters.categoria} />}
            {filters.orden !== "relevancia" && <input type="hidden" name="orden" value={filters.orden} />}
            {list && <input type="hidden" name="vista" value="lista" />}
            <fieldset className="border-t border-slate-200 pt-1 text-sm">
              <legend className="font-bold text-brand">Precio</legend>
              {ranges.map(({ id, label }) => <label key={id} className="flex min-h-11 items-center gap-2 text-muted">
                <input type="checkbox" name="precio" value={id} defaultChecked={picked.includes(id)} className="size-4 accent-accent" />{label}
              </label>)}
            </fieldset>
            <Button type="submit" className="w-full">Aplicar filtros</Button>
            {selected.length > 0 && <TextLink href={href({ precio: "" })}>Limpiar filtros</TextLink>}
          </form>
        </CatalogFilterPanel>
      </aside>

      <section aria-labelledby="catalog-results" className="min-w-0 space-y-4 lg:col-start-2 lg:row-start-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="catalog-results" className="text-2xl font-extrabold text-brand">{categoryTitle}</h2>
            <p className="text-sm text-muted">
              {matches.length ? `Mostrando ${first}–${first + records.length - 1} de ${matches.length} productos` : "0 productos"}
              {catalog.state === "stale" ? " · Datos desactualizados" : catalog.source === "simulated" ? " · Datos de prueba" : ""}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <CatalogSort order={filters.orden} fields={[...sortFields]} />
            <div role="group" aria-label="Vista del catálogo" className="flex gap-1">
              <Link href={href({ vista: "", pagina: page > 1 ? String(page) : "" })} aria-current={!list ? "true" : undefined} aria-label="Vista en cuadrícula"
                className="grid size-11 place-items-center rounded-lg bg-white text-brand shadow-sm aria-[current=true]:bg-accent aria-[current=true]:text-white"><Grid2x2 size={20} aria-hidden="true" /></Link>
              <Link href={href({ vista: "lista", pagina: page > 1 ? String(page) : "" })} aria-current={list ? "true" : undefined} aria-label="Vista en lista"
                className="grid size-11 place-items-center rounded-lg bg-white text-brand shadow-sm aria-[current=true]:bg-accent aria-[current=true]:text-white"><List size={20} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
        {records.length ? <CatalogProductCards products={records} saved={saved} signedIn={!!account} simulated={catalog.source === "simulated"} canAdd={catalog.state === "available"} list={list} /> :
          <p className="rounded-2xl bg-white p-5 text-muted">No se encontraron productos en esta categoría.</p>}
        {pages > 1 && <nav aria-label="Páginas del catálogo" className="flex flex-wrap items-center gap-4">
          {page > 1 && <TextLink href={href({ pagina: String(page - 1) })}>Anterior</TextLink>}
          <span>Página {page} de {pages}</span>
          {page < pages && <TextLink href={href({ pagina: String(page + 1) })}>Siguiente</TextLink>}
        </nav>}
      </section>
    </main>
  );
}
