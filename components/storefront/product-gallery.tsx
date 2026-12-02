import Image from "next/image";
import { ZoomIn } from "lucide-react";

import type { CatalogPhoto } from "../../lib/commercial/demo-editorial";
import { Dialog } from "../ui/dialog";
import { ProductImage } from "./product-image";

export function ProductGallery({ photos, selected, onSelect }: {
  photos: readonly CatalogPhoto[]; selected: number; onSelect: (index: number) => void;
}) {
  const photo = photos[selected];
  return (
    <div className={`min-w-0 ${photos.length ? "grid gap-3 sm:grid-cols-[4.25rem_minmax(0,1fr)] sm:items-start" : ""}`}>
      <div className="relative min-w-0 sm:col-start-2 sm:row-start-1">
        <ProductImage photo={photo} sizes="(min-width: 1200px) 33vw, (min-width: 768px) 43vw, 95vw" />
        {photo && <div className="absolute end-3 top-3">
          <Dialog trigger="Ampliar imagen" title="Imagen del producto" icon={<ZoomIn size={21} aria-hidden="true" />}>
            <ProductImage photo={photo} sizes="(min-width: 640px) 448px, 85vw" />
          </Dialog>
        </div>}
      </div>
      {photos.length > 0 && (
        <div className="flex flex-wrap gap-2 sm:col-start-1 sm:row-start-1 sm:flex-col" role="group" aria-label="Fotos del producto">
          {photos.map((item, index) => (
            <button type="button" key={`${item.src}-${index}`} aria-label={`Ver foto ${index + 1}`} aria-pressed={selected === index}
              onClick={() => onSelect(index)}
              className="relative size-16 shrink-0 overflow-hidden rounded-xl border-2 border-transparent bg-canvas aria-pressed:border-accent sm:size-[4.25rem]">
              <Image src={item.src} alt="" fill sizes="68px" unoptimized={item.src.startsWith("/api/editorial/imagen/")} className="object-contain" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
