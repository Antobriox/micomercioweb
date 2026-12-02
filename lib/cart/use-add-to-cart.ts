"use client";

import { useRef, useState } from "react";

import { recordFunnelEvent } from "../analytics/demo-funnel";
import type { Variant } from "../commercial/contracts";
import { variantPricing } from "../commercial/pricing";
import { changeAccountCart } from "./client-account";
import { addGuestCartLine } from "./guest";

export function useAddToCart(signedIn: boolean) {
  const [pending, setPending] = useState(false);
  const writing = useRef(false);
  const attempt = useRef<{ sku: string; count: number; key: string }>(null);

  async function add(variant: Variant, count: number, limit: number) {
    if (writing.current) return null;
    if (!Number.isSafeInteger(count) || count < 1 || count > limit) return {
      ok: false, focusQuantity: true,
      message: `Usa una cantidad entera. El límite de esta presentación, incluido tu carrito, es ${limit}.`,
    };

    if (signedIn) {
      if (attempt.current?.sku !== variant.id || attempt.current.count !== count) {
        attempt.current = { sku: variant.id, count, key: crypto.randomUUID() };
      }
      writing.current = true;
      setPending(true);
      try {
        const saved = await changeAccountCart("add", variant.id, count, attempt.current.key);
        if (saved !== "error") attempt.current = null;
        if (saved === "saved") {
          recordFunnelEvent("add");
          return { ok: true, message: "Producto agregado al carrito de prueba." };
        }
        if (saved === "limit") return { ok: false, message: `El límite de esta presentación, incluido tu carrito, es ${limit}.` };
        if (saved === "error") return { ok: false, message: "No pudimos confirmar el cambio. Intenta nuevamente con la misma cantidad." };
      } finally {
        writing.current = false;
        setPending(false);
      }
    }

    const status = addGuestCartLine(variant.id, count, limit, variantPricing(variant).current);
    if (status === "added") {
      recordFunnelEvent("add");
      return { ok: true, message: "Producto agregado al carrito de prueba." };
    }
    return {
      ok: false, focusQuantity: status === "limit",
      message: status === "limit" ? `El límite de esta presentación, incluido tu carrito, es ${limit}.` : "No se pudo guardar el carrito en este navegador.",
    };
  }

  return { add, pending };
}
