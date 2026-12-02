"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState, type ReactNode } from "react";

export function CatalogFilterPanel({ children, initiallyOpen }: { children: ReactNode; initiallyOpen: boolean }) {
  const id = useId();
  const [open, setOpen] = useState(initiallyOpen);
  return (
    <div className="mt-3 border-t border-slate-200 pt-1">
      <h2 className="hidden py-2.5 text-lg font-extrabold text-brand lg:block">Filtros</h2>
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={id}
        className="flex min-h-11 w-full items-center justify-between gap-2 text-left font-display text-lg font-extrabold text-brand lg:hidden">
        Filtros <ChevronDown size={18} aria-hidden="true" className={open ? "rotate-180" : undefined} />
      </button>
      <div id={id} className={open ? "" : "hidden lg:block"}>{children}</div>
    </div>
  );
}
