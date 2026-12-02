import { ChevronRight, House, MapPin, UserRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { DesktopNavigation } from "./desktop-navigation";
import { CartCount } from "./cart-count";
import { MobileNavigation } from "./mobile-navigation";
import { SearchBox } from "./search-box";

export { StoreFooter } from "./store-footer";

export function StoreHeader() {
  return (
    <>
      <a href="#contenido" className="fixed top-3 left-3 z-50 -translate-y-24 rounded-lg bg-white px-4 py-3 font-semibold text-brand shadow focus:translate-y-0">
        Saltar al contenido
      </a>
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-[96rem] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-2 gap-y-2 px-3 py-2 sm:px-6 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-x-8 lg:py-3 xl:px-10">
          <div className="flex min-w-0 items-center gap-1">
            <MobileNavigation />
            <Link href="/" aria-label="Comisariato Mi Comercio, inicio" className="flex min-h-11 min-w-0 items-center">
              <Image src="/logo/mi%20Comercio.png" alt="" width={2169} height={725}
                sizes="(min-width: 1280px) 256px, (min-width: 1024px) 224px, (min-width: 640px) 176px, (min-width: 375px) 144px, 112px"
                className="h-auto w-28 min-[375px]:w-36 sm:w-44 lg:w-56 xl:w-64" />
            </Link>
          </div>
          <SearchBox />
          <div className="col-start-3 row-start-1 flex items-center gap-1 lg:gap-2">
            <Link href="/horarios" className="hidden min-h-11 items-center gap-2 px-2 text-brand xl:inline-flex">
              <MapPin size={24} aria-hidden="true" className="text-accent" />
              <span className="grid leading-tight"><strong>Portoviejo</strong><span className="text-sm text-muted">Retiro en tienda</span></span>
            </Link>
            <Link href="/acceso" className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-xl px-2 font-semibold text-brand">
              <UserRound size={20} aria-hidden="true" /><span className="sr-only md:not-sr-only">Cuenta</span>
            </Link>
            <CartCount />
          </div>
        </div>
        <DesktopNavigation />
      </header>
    </>
  );
}

export function Breadcrumbs({ links, className }: { links: readonly { label: string; href?: string }[]; className?: string }) {
  return (
    <nav aria-label="Ruta de navegación" className={className}>
      <ol className="flex min-w-0 flex-wrap items-center gap-x-1 gap-y-1 text-sm sm:gap-x-2">
        <li>
          <Link href="/" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand/8 px-3.5 font-bold text-brand hover:bg-brand/15">
            <House size={17} aria-hidden="true" />
            Inicio
          </Link>
        </li>
        {links.map(({ label, href }) => (
          <li key={label} className="flex min-w-0 max-w-full items-center gap-1 sm:gap-2">
            <ChevronRight size={15} className="shrink-0 text-muted" aria-hidden="true" />
            {href ? (
              <Link href={href} className="inline-flex min-h-11 min-w-0 items-center rounded-lg px-2 py-1 font-semibold wrap-anywhere text-brand hover:bg-brand/8">{label}</Link>
            ) : (
              <span aria-current="page" className="min-w-0 rounded-full bg-error-surface px-3.5 py-2 font-bold wrap-anywhere text-accent-hover">{label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function StorePage({ title, parents = [], children }: {
  title: string;
  parents?: readonly { label: string; href: string }[];
  children: ReactNode;
}) {
  return (
    <main className="mx-auto min-h-[55vh] max-w-7xl px-5 py-8 sm:px-8">
      <Breadcrumbs className="mb-4" links={[...parents, { label: title }]} />
      <h1 className="mb-5 text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
      {children}
    </main>
  );
}
