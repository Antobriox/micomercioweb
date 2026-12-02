"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { mainNavigation } from "../../lib/navigation";

export function DesktopNavigation() {
  const pathname = usePathname();
  return (
    <div className="relative h-1 bg-brand text-white lg:h-auto">
      <nav aria-label="Navegación principal" className="relative z-10 mx-auto hidden max-w-6xl grid-cols-6 px-12 text-sm font-semibold lg:grid xl:px-16 xl:text-base">
        {mainNavigation.map(({ href, label, Icon }) => (
          <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}
            className="inline-flex min-h-13 items-center justify-center gap-2 border-b-4 border-transparent px-2 pt-1 hover:bg-white/10 focus-visible:z-10 focus-visible:outline-white aria-[current=page]:border-accent">
            <Icon size={20} aria-hidden="true" className="shrink-0" />{label}
          </Link>
        ))}
      </nav>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 end-0 w-8 bg-accent [clip-path:polygon(65%_0,100%_0,100%_100%,0_100%)] lg:w-12 xl:w-16" />
    </div>
  );
}
