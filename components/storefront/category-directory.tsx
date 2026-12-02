"use client";

import { ArrowRight, ChevronRight, LayoutGrid, Package, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";

import { normalizeSearch } from "../../lib/commercial/search";

export type CategoryEntry = {
  id: string;
  label: string;
  image?: string;
  featured: boolean;
};

const featuredCopy = new Map([
  ["despensa", "Los básicos que no pueden faltar en tu cocina."],
  ["bebidas", "Algo refrescante para acompañar tus comidas."],
]);

function categoryHref(id: string) {
  return { pathname: "/catalogo", query: { categoria: id } };
}

export function CategoryDirectory({ categories }: { categories: CategoryEntry[] }) {
  const [query, setQuery] = useState("");
  const directoryId = useId();
  const term = normalizeSearch(query);
  const matches = categories.filter(({ label }) => normalizeSearch(label).includes(term));
  const featured = categories.filter(({ featured }) => featured).slice(0, 3);

  return (
    <>
      <section aria-labelledby="all-categories" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="all-categories" className="text-2xl font-extrabold text-brand sm:text-3xl">Todas las categorías</h2>
          <label className="flex min-h-11 w-full max-w-72 items-center gap-2 rounded-full border border-border bg-white px-3 text-brand">
            <Search size={19} className="shrink-0" aria-hidden="true" />
            <span className="sr-only">Buscar categoría</span>
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar categoría..." className="min-h-11 min-w-0 flex-1 rounded-lg bg-transparent px-1 text-sm text-ink" />
          </label>
        </div>
        <p role="status" className={matches.length ? "sr-only" : "text-sm text-muted"}>
          {matches.length ? `${matches.length} ${matches.length === 1 ? "categoría" : "categorías"}`
            : categories.length ? "No se encontraron categorías." : "No hay categorías disponibles."}
        </p>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7">
          {matches.map(({ id, label, image }) => (
            <li key={id} className="min-w-0">
              <Link href={categoryHref(id)} className="flex h-full flex-col gap-1 rounded-2xl border border-slate-200 bg-white p-3 text-brand shadow-sm transition-colors hover:border-brand motion-reduce:transition-none">
                <div className="relative grid h-24 place-items-center overflow-hidden rounded-lg">
                  {image ? <Image src={image} alt="" fill unoptimized={image.startsWith("/api/editorial/imagen/")} sizes="180px" className="object-contain" /> : <Package size={42} strokeWidth={1.5} aria-hidden="true" />}
                </div>
                <span className="flex min-h-9 flex-1 items-center justify-between gap-2 font-display text-sm font-extrabold">
                  <span className="break-words">{label}</span><ChevronRight size={18} className="shrink-0" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
          {!term && <li className="min-w-0">
            <Link href="/catalogo" className="flex h-full min-h-36 flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 text-center font-display text-sm font-extrabold text-brand shadow-sm hover:border-brand">
              <LayoutGrid size={36} strokeWidth={1.7} aria-hidden="true" /> Ver todo el catálogo
            </Link>
          </li>}
        </ul>
      </section>

      {!term && featured.length > 0 && (
        <section aria-labelledby="featured-categories" className="space-y-3">
          <h2 id="featured-categories" className="text-2xl font-extrabold text-brand sm:text-3xl">Categorías destacadas</h2>
          <ul className={`grid gap-3 sm:grid-cols-2 ${featured.length > 2 ? "xl:grid-cols-3" : ""}`}>
            {featured.map(({ id, label, image }, index) => {
              const description = featuredCopy.get(id);
              const cardId = `${directoryId}-featured-${index}`;
              return (
              <li key={id} className="min-w-0">
                <Link href={categoryHref(id)} aria-labelledby={`${cardId}-title`} aria-describedby={description ? `${cardId}-description` : undefined}
                  className={`relative isolate flex min-h-32 items-center justify-between gap-3 overflow-hidden rounded-2xl px-5 py-4 font-display text-xl font-extrabold text-white focus-visible:outline-offset-4 sm:px-6 ${index % 2 ? "bg-accent hover:bg-accent-hover" : "bg-brand hover:bg-brand-hover"}`}>
                  <div aria-hidden="true" className="absolute inset-y-0 end-[12%] w-[35%] skew-x-[-18deg] bg-white/10" />
                  {image && <div className="absolute inset-y-2 end-[14%] w-[38%]">
                    <Image src={image} alt="" fill unoptimized={image.startsWith("/api/editorial/imagen/")} sizes="(min-width: 640px) 210px, 120px" className="object-contain" />
                  </div>}
                  <span className="relative max-w-[48%] break-words">
                    <span id={`${cardId}-title`} className="block leading-tight">{label}</span>
                    {description && <span id={`${cardId}-description`} className="mt-1 block font-sans text-sm leading-snug font-medium">{description}</span>}
                  </span>
                  <span className="relative grid size-10 shrink-0 place-items-center rounded-full bg-white text-brand">
                    <ArrowRight size={19} aria-hidden="true" />
                  </span>
                </Link>
              </li>
              );
            })}
          </ul>
        </section>
      )}
    </>
  );
}
