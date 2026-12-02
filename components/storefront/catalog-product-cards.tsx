import { Clock3, Heart } from "lucide-react";
import Link from "next/link";

import { availability, purchaseLimit } from "../../lib/commercial/catalog";
import type { Product } from "../../lib/commercial/contracts";
import { demoEditorial } from "../../lib/commercial/demo-editorial";
import { variantPricing } from "../../lib/commercial/pricing";
import { CatalogAdd } from "./catalog-add";
import { FavoriteButton } from "./favorite-button";
import { ProductImage } from "./product-image";

const promotionDate = new Intl.DateTimeFormat("es-EC", { timeZone: "America/Guayaquil", dateStyle: "medium" });

export function CatalogProductCards({ products, saved, signedIn, simulated, canAdd, list, compact = false, showPromotionDetails = false }: {
  products: readonly Product[]; saved: ReadonlySet<string>; signedIn: boolean; simulated: boolean; canAdd: boolean; list: boolean; compact?: boolean; showPromotionDetails?: boolean;
}) {
  return (
    <ul className={list ? "grid gap-3" : compact ? "grid gap-3 min-[400px]:grid-cols-2 2xl:grid-cols-4" : `grid gap-3 min-[540px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ${showPromotionDetails ? "2xl:grid-cols-5" : ""}`}>
      {products.map((product) => {
        const variant = product.variants[0];
        const { offer, current } = variantPricing(variant);
        const photo = product.editorial?.photos.find(({ variantId }) => !variantId || variantId === variant?.id)
          ?? (simulated ? demoEditorial(product.id)?.photos.find(({ variantId }) => !variantId || variantId === variant?.id) : undefined);
        const href = `/producto/${encodeURIComponent(product.slug)}`;

        return (
          <li key={product.id} className="min-w-0">
            <article className={`relative h-full rounded-2xl border border-slate-200 bg-white p-3 shadow-sm ${list ? "grid gap-4 sm:grid-cols-[9rem_1fr] sm:items-center" : "flex flex-col"}`}>
              <ProductImage photo={photo} className="bg-white" sizes={list ? "(min-width: 640px) 144px, 90vw" : "(min-width: 1280px) 240px, (min-width: 540px) 42vw, 90vw"} />
              {offer && <span className="absolute top-4 left-4 rounded-md bg-accent px-2 py-1 text-xs font-bold text-white">{showPromotionDetails && offer.percentage > 0 ? `−${offer.percentage} %` : "Oferta"}</span>}
              <div className="absolute end-3 top-3 z-20">
                {signedIn ? <FavoriteButton productId={product.id} saved={saved.has(product.id)} compact productName={product.name} /> :
                  <Link href={{ pathname: "/acceso", query: { volver: href } }} aria-label={`Inicia sesión para guardar ${product.name}`}
                    className="grid size-11 place-items-center rounded-full bg-white text-brand shadow-sm hover:text-accent">
                    <Heart size={20} aria-hidden="true" />
                  </Link>}
              </div>
              <div className="mt-2 flex min-w-0 flex-1 flex-col">
                <h3 className="text-base font-extrabold text-brand">
                  <Link href={href} className="inline-flex min-h-11 items-center after:absolute after:inset-0 after:z-10 after:rounded-2xl after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-brand">{product.name}</Link>
                </h3>
                <p className="text-sm text-muted">{variant?.presentation || "Presentación no disponible"}{product.variants.length > 1 && " · más presentaciones"}</p>
                {variant ? (
                  <CatalogAdd key={variant.id} variant={variant} limit={canAdd ? purchaseLimit(variant) : 0}
                    signedIn={signedIn} compact={compact} price={current} previousPrice={offer?.previous ?? null} availabilityLabel={availability(variant)}>
                    {showPromotionDetails && offer?.endsAt && (
                      <p className="mt-1 flex w-fit items-center gap-1 rounded-md bg-accent/10 px-2 py-1 text-xs font-semibold text-accent">
                        <Clock3 size={14} aria-hidden="true" /> Hasta <time dateTime={offer.endsAt}>{promotionDate.format(new Date(offer.endsAt))}</time>
                      </p>
                    )}
                    {showPromotionDetails && offer?.conditions && <p className="mt-1 text-xs text-muted">{offer.conditions}</p>}
                  </CatalogAdd>
                ) : (
                  <div className="mt-1">
                    <p className="text-lg font-extrabold text-accent">Precio no disponible</p>
                    <p className="text-xs text-muted">Sin disponibilidad</p>
                  </div>
                )}
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
