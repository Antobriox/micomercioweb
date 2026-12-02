"use client";

import { CircleCheck, Minus, Package, Plus, ShoppingBag, ShoppingCart, Store } from "lucide-react";
import Link from "next/link";
import { useRef, useState, type FormEvent, type ReactNode } from "react";

import { useAddToCart } from "../../lib/cart/use-add-to-cart";
import { availability, purchaseLimit } from "../../lib/commercial/catalog";
import type { Variant } from "../../lib/commercial/contracts";
import type { CatalogPhoto } from "../../lib/commercial/demo-editorial";
import { variantPricing } from "../../lib/commercial/pricing";
import { Button, Notice, TextLink } from "../ui/primitives";
import { FunnelMark } from "./funnel-mark";
import { ProductGallery } from "./product-gallery";
import { ProductPrice } from "./product-price";

export function ProductPurchase({ title, brand, category, favorite, variants, photos, canAdd, signedIn }: {
  title: string; brand: string; category: { label: string; href: string }; favorite: ReactNode;
  variants: readonly Variant[]; photos: readonly CatalogPhoto[]; canAdd: boolean; signedIn: boolean;
}) {
  const [id, setId] = useState(variants.length === 1 ? variants[0].id : "");
  const [quantity, setQuantity] = useState("1");
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);
  const { add: addToCart, pending } = useAddToCart(signedIn);
  const selector = useRef<HTMLSelectElement>(null);
  const quantityField = useRef<HTMLInputElement>(null);
  const variant = variants.find((entry) => entry.id === id);
  const preview = variant ?? variants[0];
  const visiblePhotos = photos.filter((photo) => !photo.variantId || photo.variantId === preview?.id);
  const limit = variant && canAdd ? purchaseLimit(variant) : 0;
  const count = /^\d+$/.test(quantity) ? Number(quantity) : NaN;
  const visibleCount = variant && Number.isSafeInteger(count) && count >= 1 && count <= limit ? count : 1;
  const available = !!preview && canAdd && purchaseLimit(preview) > 0;
  const status = canAdd || preview?.availableQuantity === 0
    ? preview ? availability(preview) : "Sin presentaciones disponibles"
    : "Disponibilidad no confirmada";

  function updateQuantity(value: string) {
    setQuantity(value);
    setResult(null);
  }

  async function add(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    if (!variant) {
      setResult({ ok: false, message: "Selecciona una presentación antes de agregar el producto." });
      selector.current?.focus();
      return;
    }
    const next = await addToCart(variant, count, limit);
    if (next) {
      setResult(next);
      if (next.focusQuantity) quantityField.current?.focus();
    }
  }

  return (
    <div className="grid items-start gap-6 md:grid-cols-2 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1.05fr)_minmax(0,0.7fr)]">
      <FunnelMark kind="product" />
      <ProductGallery photos={visiblePhotos} selected={photoIndex} onSelect={setPhotoIndex} />

      <div className="min-w-0 space-y-3">
        {variantPricing(preview).offer && <span className="inline-flex rounded-full bg-accent px-3 py-1 text-sm font-bold text-white">Oferta</span>}
        <h1 className="text-3xl leading-tight font-extrabold text-brand lg:text-4xl">{title}</h1>
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted">
          {brand && <p>Marca <strong className="text-brand">{brand}</strong></p>}
          <p>Categoría <Link className="font-bold text-brand underline-offset-4 hover:underline" href={category.href}>{category.label}</Link></p>
        </div>

        <div aria-live="polite" className="space-y-2">
          <ProductPrice variant={preview} quantity={visibleCount} details emphasis />
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
            <span className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 font-bold ${available ? "bg-success-surface text-success" : "bg-canvas text-muted"}`}>
              {available && <CircleCheck size={17} aria-hidden="true" />}{status}
            </span>
            {variant?.availableQuantity != null && canAdd && <span className="text-muted">Existencia de prueba: {variant.availableQuantity}</span>}
          </div>
        </div>

        {variants.length > 1 && <div>
          <label htmlFor="product-variant" className="text-sm font-bold text-brand">Presentación</label>
          <select ref={selector} id="product-variant" className="ui-field mt-1" value={id} disabled={!canAdd || pending} onChange={(event) => {
            setId(event.target.value);
            updateQuantity("1");
            setPhotoIndex(0);
          }}>
            <option value="">Elige una presentación</option>
            {variants.map(({ id, presentation }) => <option key={id} value={id}>{presentation}</option>)}
          </select>
        </div>}

        <div className="flex flex-wrap items-start gap-2">
          <form onSubmit={add} noValidate className="flex min-w-0 flex-wrap items-center gap-2">
            <div className="inline-flex items-center rounded-xl bg-canvas" role="group" aria-label="Controles de cantidad">
              <button type="button" aria-label="Reducir cantidad" disabled={pending || limit === 0 || count <= 1}
                className="grid size-11 place-items-center rounded-xl text-brand disabled:text-muted" onClick={() => updateQuantity(String(Math.max(1, visibleCount - 1)))}>
                <Minus size={17} aria-hidden="true" />
              </button>
              <label htmlFor="product-quantity" className="sr-only">Cantidad</label>
              <input ref={quantityField} id="product-quantity" className="min-h-11 w-12 [appearance:textfield] rounded-md bg-transparent text-center font-bold text-brand [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                type="number" min={1} max={limit || undefined} step={1} inputMode="numeric" disabled={pending || limit === 0} value={quantity}
                onChange={(event) => updateQuantity(event.target.value)} />
              <button type="button" aria-label="Aumentar cantidad" disabled={pending || limit === 0 || count >= limit}
                className="grid size-11 place-items-center rounded-xl text-brand disabled:text-muted" onClick={() => updateQuantity(String(Math.min(limit, visibleCount + 1)))}>
                <Plus size={17} aria-hidden="true" />
              </button>
            </div>
            <Button type="submit" aria-label="Agregar al carrito" className="bg-accent! hover:bg-accent-hover! disabled:bg-canvas!"
              disabled={!canAdd || variants.length === 0 || (!!variant && limit === 0)} loadingLabel={pending ? "Agregando" : undefined}>
              <ShoppingCart size={19} aria-hidden="true" /> Agregar
            </Button>
          </form>
          {favorite}
        </div>
        {limit > 0 && <p className="text-xs text-muted">Hasta {limit} por pedido.</p>}
        {result && <Notice tone={result.ok ? "success" : "error"} announce>{result.message}</Notice>}
        {result?.ok && <TextLink href="/carrito">Ver carrito</TextLink>}
      </div>

      <aside aria-label="Detalles del producto" className="grid min-w-0 gap-2 md:col-span-2 md:grid-cols-3 xl:col-span-1 xl:grid-cols-1">
        <div className="flex min-w-0 items-center gap-3 rounded-xl bg-canvas p-4">
          <ShoppingBag size={23} aria-hidden="true" className="shrink-0 text-brand" />
          <div><p className="font-bold text-brand">Presentación</p><p className="text-sm text-muted">{preview ? `${preview.presentation} · por ${preview.unit}` : "Sin presentación"}</p></div>
        </div>
        <div className="flex min-w-0 items-center gap-3 rounded-xl bg-canvas p-4">
          <Package size={23} aria-hidden="true" className="shrink-0 text-brand" />
          <div><p className="font-bold text-brand">Categoría</p><Link href={category.href} className="text-sm text-brand underline-offset-4 hover:underline">{category.label}</Link></div>
        </div>
        <div className="flex min-w-0 items-center gap-3 rounded-xl bg-canvas p-4">
          <Store size={23} aria-hidden="true" className="shrink-0 text-brand" />
          <div><p className="font-bold text-brand">Retiro en tienda</p><p className="text-sm text-muted">En Comisariato Mi Comercio</p></div>
        </div>
      </aside>
    </div>
  );
}
