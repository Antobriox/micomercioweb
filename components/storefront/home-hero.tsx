import { ArrowRight, ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function HomeHero({ title, mode }: { title?: string; mode: string }) {
  return (
    <section aria-labelledby="home-title" className="relative isolate overflow-hidden rounded-3xl bg-white shadow-sm md:grid md:min-h-[26rem] md:grid-cols-[1fr_1.15fr]">
      <div className="relative z-10 px-6 py-8 sm:px-10 md:py-11 lg:ps-20 lg:pe-0">
        <p className="mb-3 text-sm font-semibold text-muted">{mode}</p>
        <h1 id="home-title" className="max-w-[16ch] text-3xl leading-[1.06] font-extrabold tracking-tight text-brand sm:text-5xl xl:text-[3.6rem]">
          {title || <>Tus productos de siempre, <span className="text-accent">ahora también en línea</span></>}
        </h1>
        <p className="mt-4 max-w-[29ch] text-base font-semibold text-muted sm:text-xl">Haz tu pedido, lo preparamos por ti y retíralo en tienda.</p>
        <Link href="/catalogo" className="mt-6 inline-flex min-h-12 max-w-full items-center justify-center gap-3 rounded-xl bg-accent px-5 py-3 font-bold text-white transition-colors hover:bg-accent-hover motion-reduce:transition-none sm:text-lg">
          <ShoppingCart size={23} aria-hidden="true" /> Hacer mi pedido <ArrowRight size={20} aria-hidden="true" />
        </Link>
        <p className="mt-4 text-sm text-muted">Este sitio utiliza datos de prueba. Los pedidos comerciales están deshabilitados.</p>
      </div>
      <div className="relative aspect-[2/1] overflow-hidden md:absolute md:inset-y-0 md:end-0 md:w-[59%] md:aspect-auto">
        <Image src="/demo/canasta-supermercado.webp" alt="" fill preload sizes="(min-width: 768px) 58vw, 100vw"
          className="object-cover object-[65%_58%]" />
        <div aria-hidden="true" className="absolute inset-y-0 start-0 hidden w-2/5 bg-gradient-to-r from-white via-white/70 to-transparent md:block" />
        <div aria-hidden="true" className="absolute end-0 top-0 h-2/5 w-1/4 bg-accent [clip-path:polygon(66%_0,100%_0,100%_35%,27%_100%,0_100%)]" />
        <div aria-hidden="true" className="absolute bottom-0 end-0 h-2/5 w-1/5 bg-brand [clip-path:polygon(100%_0,100%_100%,0_100%)]" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute start-0 top-1/2 hidden h-36 w-10 bg-accent [clip-path:polygon(0_14%,100%_0,0_100%)] lg:block" />
    </section>
  );
}
