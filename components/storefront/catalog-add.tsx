"use client";

import { Minus, Plus, ShoppingCart } from "lucide-react";
import { useState, type ReactNode } from "react";

import { lineEstimate } from "../../lib/cart/estimate";
import { useAddToCart } from "../../lib/cart/use-add-to-cart";
import { formatMoney } from "../../lib/commercial/catalog";
import type { Money, Variant } from "../../lib/commercial/contracts";

export function CatalogAdd({ variant, limit, signedIn, price, previousPrice, availabilityLabel, compact = false, children }: {
  variant: Variant; limit: number; signedIn: boolean; price: Money | null; previousPrice: Money | null; availabilityLabel: string; compact?: boolean; children?: ReactNode;
}) {
  const [quantity, setQuantity] = useState(1);
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(null);
  const { add, pending } = useAddToCart(signedIn);
  const count = Math.min(quantity, Math.max(1, limit));

  return (
    <form className="flex flex-1 flex-col" onSubmit={async (event) => {
      event.preventDefault();
      const next = await add(variant, count, limit);
      if (next) setResult(next);
    }}>
      <div aria-live="polite" aria-atomic="true" className="mt-1 flex flex-wrap items-baseline gap-x-2">
        <p className="text-lg font-extrabold text-accent">
          <span className="sr-only">{count > 1 ? "Subtotal " : "Precio "}</span>{formatMoney(lineEstimate(price, count))}
        </p>
        {previousPrice && <p className="text-xs text-muted"><span className="sr-only">Antes </span><del>{formatMoney(lineEstimate(previousPrice, count))}</del></p>}
      </div>
      {count > 1 && <p className="text-xs text-muted">{formatMoney(price)} por presentación</p>}
      {children}
      <p className="mb-1 text-xs text-muted">{availabilityLabel}</p>
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-3">
        {!compact && <div role="group" aria-label="Cantidad" className="relative z-20 inline-flex items-center rounded-lg bg-canvas">
          <button type="button" aria-label="Reducir cantidad" className="grid min-h-11 min-w-11 place-items-center rounded-lg text-brand disabled:text-muted"
            disabled={pending || count <= 1} onClick={() => setQuantity(count - 1)}><Minus size={16} aria-hidden="true" /></button>
          <output aria-label="Cantidad seleccionada" className="min-w-5 text-center text-sm font-bold tabular-nums">{count}</output>
          <button type="button" aria-label="Aumentar cantidad" className="grid min-h-11 min-w-11 place-items-center rounded-lg text-brand disabled:text-muted"
            disabled={pending || count >= limit} onClick={() => setQuantity(count + 1)}><Plus size={16} aria-hidden="true" /></button>
        </div>}
        <button type="submit" disabled={pending || limit < 1}
          className="relative z-20 inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-lg bg-accent px-3 text-sm font-bold text-white hover:bg-accent-hover disabled:bg-canvas disabled:text-muted">
          <ShoppingCart size={17} aria-hidden="true" />{pending ? "Agregando" : "Agregar"}
        </button>
      </div>
      {result && <p role="status" className={`mt-2 text-sm ${result.ok ? "text-success" : "text-accent"}`}>{result.message}</p>}
    </form>
  );
}
