import { ArrowRight, Clock3, MapPin, Send, Star, Store, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { helpNavigation, mainNavigation } from "../../lib/navigation";

const exploreNavigation = [
  ...mainNavigation.filter(({ href }) => href === "/catalogo" || href === "/categorias" || href === "/promociones"),
  { href: "/promociones?tipo=semana", label: "Ofertas de la semana", Icon: Star },
  ...mainNavigation.filter(({ href }) => href === "/nosotros"),
];

function FooterNavigation({ title, links }: {
  title: string;
  links: readonly { href: string; label: string; Icon: LucideIcon }[];
}) {
  return (
    <nav aria-label={title}>
      <h2 className="text-lg leading-snug font-extrabold text-brand xl:text-xl">{title}</h2>
      <div aria-hidden="true" className="mt-2 mb-1 h-0.5 w-12 rounded-full bg-linear-to-r from-accent to-accent/30" />
      <ul>
        {links.map(({ href, label, Icon }) => (
          <li key={href}>
            <Link href={href} className="inline-flex min-h-11 items-center gap-2.5 rounded-md py-1.5 text-sm font-medium text-brand underline-offset-4 hover:text-accent-hover hover:underline">
              <Icon size={19} className="shrink-0" aria-hidden="true" />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function StoreFooter() {
  return (
    <footer className="border-t border-brand/12 bg-white">
      <div className="mx-auto grid max-w-[96rem] grid-cols-2 gap-x-4 gap-y-6 px-4 pt-8 pb-5 sm:gap-x-8 sm:px-7 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)_minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-x-6 lg:px-10 lg:pt-10 xl:gap-x-8">
        <div className="col-span-2 grid content-start gap-3 lg:col-span-1 lg:border-e lg:border-brand/15 lg:pe-5">
          <Image src="/logo/mi%20Comercio.png" alt="Comisariato Mi Comercio" width={2169} height={725}
            sizes="(min-width: 1280px) 260px, (min-width: 1024px) 23vw, 224px" className="h-auto w-56 max-w-full xl:w-65" />
          <p className="flex items-start gap-2 text-sm text-muted">
            <MapPin size={19} className="shrink-0 text-accent" aria-hidden="true" />
            Portoviejo, Manabí, Ecuador
          </p>
        </div>

        <FooterNavigation title="Explora la tienda" links={exploreNavigation} />
        <FooterNavigation title="Información y ayuda" links={helpNavigation} />

        <section aria-labelledby="footer-contact" className="col-span-2 self-start rounded-2xl border border-brand/12 border-t-accent bg-canvas p-4 sm:p-5 lg:col-span-1">
          <h2 id="footer-contact" className="text-xl font-extrabold text-brand">Contáctanos</h2>
          <ul className="mt-2">
            <li className="flex min-h-11 items-center gap-2.5 text-sm text-muted">
              <Store size={19} className="shrink-0 text-accent" aria-hidden="true" />
              Retiro de pedidos en tienda
            </li>
            <li><Link href="/horarios" className="ui-link gap-2.5 rounded-md text-sm decoration-brand/40">
              <Clock3 size={19} className="shrink-0 text-accent" aria-hidden="true" />
              Horarios de atención
            </Link></li>
          </ul>
          <Link href="/contacto" className="ui-action mt-3 w-full text-sm" data-tone="danger">
            <Send size={18} className="shrink-0" aria-hidden="true" /> Ver canales de atención
          </Link>
        </section>
      </div>

      <div aria-hidden="true" className="relative h-6 overflow-hidden sm:h-9">
        <div className="absolute -end-[8%] -bottom-10 h-14 w-[82%] rotate-[-1deg] rounded-[50%] bg-accent sm:h-16" />
        <div className="absolute -start-[14%] -bottom-11 h-[3.75rem] w-[130%] rotate-[1deg] rounded-[50%] bg-brand-hover sm:h-[4.5rem]" />
        <div className="absolute inset-x-0 bottom-0 h-2 bg-brand-hover" />
      </div>
      <div className="bg-brand-hover text-white">
        <div className="mx-auto flex max-w-[96rem] flex-col gap-x-8 px-4 pt-2 pb-3 sm:flex-row sm:items-center sm:justify-between sm:px-7 lg:px-10">
          <p className="py-2 text-sm text-white/90">© {new Date().getFullYear()} Comisariato Mi Comercio</p>
          <Link href="/contacto" className="inline-flex min-h-11 w-fit items-center gap-2 rounded-md text-sm font-bold underline-offset-4 hover:underline focus-visible:outline-white">
            <Store size={20} className="shrink-0" aria-hidden="true" />
            Visítanos en nuestra tienda
            <ArrowRight size={17} className="shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
