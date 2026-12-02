import { lineEstimate } from "../../lib/cart/estimate";
import { formatMoney } from "../../lib/commercial/catalog";
import type { Variant } from "../../lib/commercial/contracts";
import { variantPricing } from "../../lib/commercial/pricing";

const date = new Intl.DateTimeFormat("es-EC", {
  dateStyle: "medium", timeStyle: "short", timeZone: "America/Guayaquil",
});

export function ProductPrice({ variant, details = false, className = "", quantity = 1, emphasis = false }: {
  variant?: Variant; details?: boolean; className?: string; quantity?: number; emphasis?: boolean;
}) {
  const { current, offer } = variantPricing(variant);
  return (
    <div className={className}>
      <div className={emphasis ? "flex flex-wrap items-baseline gap-x-3" : undefined}>
        {offer?.previous && <p className={emphasis ? "order-last text-lg text-muted" : "text-sm text-muted"}>
          <span className={emphasis ? "sr-only" : undefined}>Antes </span><del>{formatMoney(lineEstimate(offer.previous, quantity))}</del>
        </p>}
        <p className={emphasis ? "text-4xl font-extrabold text-accent" : "font-extrabold"}>
          {offer && !emphasis && <span className="sr-only">Oferta </span>}{formatMoney(lineEstimate(current, quantity))}
        </p>
      </div>
      {quantity > 1 && <p className="text-sm text-muted">{formatMoney(current)} por presentación</p>}
      {!!offer?.percentage && <p className="text-sm font-semibold text-accent">{offer.percentage} % de descuento</p>}
      {details && offer && <div className="mt-1 space-y-1 text-sm text-muted">
        <p>Desde <time dateTime={offer.startsAt}>{date.format(new Date(offer.startsAt))}</time></p>
        {offer.endsAt && <p>Hasta <time dateTime={offer.endsAt}>{date.format(new Date(offer.endsAt))}</time></p>}
        {offer.conditions && <p>{offer.conditions}</p>}
      </div>}
    </div>
  );
}
