import { ArrowRight, BadgePercent, CalendarDays, Star, Tag, Zap } from "lucide-react";
import Form from "next/form";
import Link from "next/link";

import { CatalogProductCards } from "../../../components/storefront/catalog-product-cards";
import { EditorialBanners } from "../../../components/storefront/editorial-banners";
import { Breadcrumbs, StorePage } from "../../../components/storefront/layout";
import { StorefrontBanner } from "../../../components/storefront/storefront-banner";
import { Button, Card, Notice, TextLink } from "../../../components/ui/primitives";
import { purchaseLimit } from "../../../lib/commercial/catalog";
import { storefrontCategoryLabel } from "../../../lib/commercial/editorial-category";
import { variantPricing } from "../../../lib/commercial/pricing";
import { getCurrentAccount } from "../../../lib/server/account";
import { activeBanners } from "../../../lib/server/banners";
import { getStorefrontCatalog } from "../../../lib/server/commercial/storefront";

export const metadata = { title: "Promociones" };

const views = [
  { value: "", label: "Todas", Icon: Tag },
  { value: "semana", label: "Ofertas de la semana", Icon: Zap },
  { value: "descuentos", label: "Descuentos", Icon: BadgePercent },
] as const;

const week = 7 * 24 * 60 * 60 * 1000;

export default async function PromotionsPage({ searchParams }: {
  searchParams: Promise<{ categoria?: string | string[]; soloDisponibles?: string | string[]; tipo?: string | string[] }>;
}) {
  const [query, catalog, banners, account] = await Promise.all([
    searchParams, getStorefrontCatalog(), activeBanners("promotions"), getCurrentAccount(),
  ]);
  if (!("records" in catalog)) return (
    <StorePage title="Promociones"><Notice tone="error">No se pudieron consultar las promociones.</Notice></StorePage>
  );
  const now = new Date();
  const category = typeof query.categoria === "string" ? query.categoria : "";
  const inStock = query.soloDisponibles === "1";
  const type = views.find(({ value }) => value === query.tipo)?.value ?? "";
  const stale = catalog.state === "stale";
  const active = catalog.records.flatMap((product) => {
    const promotions = product.variants.flatMap((variant) => {
      const { offer } = variantPricing(variant, now);
      return offer ? [{ variant, offer }] : [];
    });
    return promotions.length ? [{ product, promotions }] : [];
  });
  const offerCategories = new Set(active.map(({ product }) => product.categoryId));
  const highestDiscount = active.reduce((max, { promotions }) =>
    promotions.reduce((best, { offer }) => Math.max(best, offer.percentage), max), 0);
  const products = active.flatMap(({ product, promotions }) => {
    if (category && category !== product.categoryId) return [];
    const match = promotions.find(({ variant, offer }) => {
      if (inStock && purchaseLimit(variant, now) === 0) return false;
      if (type === "descuentos") return offer.percentage > 0;
      if (type === "semana") return offer.endsAt !== null && Date.parse(offer.endsAt) <= now.getTime() + week;
      return true;
    });
    return match ? [{ ...product, variants: [match.variant, ...product.variants.filter(({ id }) => id !== match.variant.id)] }] : [];
  });

  const { data: favorites } = account && products.length
    ? await account.client.from("favorites").select("product_id").eq("user_id", account.id).in("product_id", products.map(({ id }) => id))
    : { data: null };
  const saved = new Set(favorites?.map(({ product_id }) => product_id));

  function href(view: typeof type) {
    return {
      pathname: "/promociones",
      query: { ...(view ? { tipo: view } : {}), ...(category ? { categoria: category } : {}), ...(inStock ? { soloDisponibles: "1" } : {}) },
    };
  }

  return (
    <main className="mx-auto max-w-[96rem] space-y-5 px-4 py-5 sm:px-7 lg:px-10">
      <Breadcrumbs links={[{ label: "Promociones" }]} />
      <StorefrontBanner id="promotions-title" title="Promociones" description="Explora las ofertas vigentes y prepara tu pedido para retiro en tienda."
        icon={<Tag strokeWidth={1.7} className="hidden size-12 shrink-0 sm:block" aria-hidden="true" />}
        badge={!stale && highestDiscount > 0 ? (
          <span className="inline-flex flex-wrap items-baseline gap-x-1 rounded-xl border-2 border-white bg-accent px-3 py-2 text-white shadow-sm sm:flex-col sm:items-center">
            <span className="text-sm font-bold">Hasta</span><strong className="font-display text-2xl leading-none sm:text-4xl">{highestDiscount} %</strong>
            <span className="text-sm font-bold">de descuento</span>
          </span>
        ) : undefined} />
      {stale ? <Notice tone="warning">Promociones con datos desactualizados. La compra no está disponible.</Notice>
        : catalog.source === "simulated" && <p className="text-xs font-semibold text-muted">Ofertas de demostración.</p>}

      <nav aria-label="Tipos de promociones" className="flex flex-wrap gap-2">
        {views.map(({ value, label, Icon }) => (
          <Link key={label} href={href(value)} aria-current={type === value ? "page" : undefined}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-brand hover:border-brand aria-[current=page]:border-accent aria-[current=page]:bg-accent aria-[current=page]:text-white sm:flex-1">
            <Icon size={18} aria-hidden="true" />{label}
          </Link>
        ))}
        {banners.length > 0 && <Link href="#campanas" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-brand hover:border-brand sm:flex-1">
          <Star size={18} aria-hidden="true" /> Promos especiales
        </Link>}
      </nav>

      <section aria-labelledby="offers-heading" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="offers-heading" className="flex items-center gap-2 text-2xl font-extrabold text-brand">
            <CalendarDays size={24} aria-hidden="true" />
            {type === "semana" ? "Ofertas de la semana" : type === "descuentos" ? "Descuentos vigentes" : "Ofertas vigentes"}
          </h2>
          {type && <TextLink href={href("")} className="gap-2 text-accent">Ver todas <ArrowRight size={17} aria-hidden="true" /></TextLink>}
        </div>
        <details className="rounded-xl border border-slate-200 bg-white px-4" open={!!(category || inStock) || undefined}>
          <summary className="min-h-11 cursor-pointer py-2.5 text-sm font-semibold text-brand">Filtros de promociones</summary>
          <Form action="/promociones" className="flex flex-wrap items-end gap-x-5 gap-y-2 pb-3">
            {type && <input type="hidden" name="tipo" value={type} />}
            <label className="grid min-w-0 gap-1 text-sm font-semibold">Categoría
              <select name="categoria" className="ui-field" defaultValue={category}>
                <option value="">Todas</option>
                {[...offerCategories].map((id) => <option key={id} value={id}>{storefrontCategoryLabel(catalog.records, id)}</option>)}
              </select>
            </label>
            <label className="flex min-h-11 items-center gap-2 text-sm">
              <input type="checkbox" name="soloDisponibles" value="1" defaultChecked={inStock} /> Solo disponibles
            </label>
            <Button type="submit">Aplicar</Button>
          </Form>
        </details>
        {products.length ? (
          <CatalogProductCards products={products} saved={saved} signedIn={!!account} simulated={catalog.source === "simulated"}
            canAdd={!stale && catalog.state === "available"} list={false} showPromotionDetails />
        ) : <Card><p>No hay promociones vigentes con esta selección.</p><TextLink href="/catalogo">Ver el catálogo</TextLink></Card>}
      </section>

      <ul className="grid gap-3 sm:grid-cols-2">
        <li><Link href={href("semana")} className="flex min-h-20 items-center gap-3 rounded-2xl bg-accent px-5 py-3 text-white hover:bg-accent-hover">
          <Zap size={32} className="shrink-0" aria-hidden="true" />
          <span className="flex-1"><strong className="block font-display text-lg">Ofertas de la semana</strong><span className="text-sm">Ofertas que vencen en los próximos siete días.</span></span>
          <ArrowRight size={21} className="shrink-0" aria-hidden="true" />
        </Link></li>
        <li><Link href={href("descuentos")} className="flex min-h-20 items-center gap-3 rounded-2xl bg-brand px-5 py-3 text-white hover:bg-brand-hover">
          <BadgePercent size={32} className="shrink-0" aria-hidden="true" />
          <span className="flex-1"><strong className="block font-display text-lg">Descuentos</strong><span className="text-sm">Compara el precio de oferta con el anterior.</span></span>
          <ArrowRight size={21} className="shrink-0" aria-hidden="true" />
        </Link></li>
      </ul>
      {banners.length > 0 && <div id="campanas" className="scroll-mt-44"><EditorialBanners rows={banners} products={catalog.records} /></div>}
    </main>
  );
}
