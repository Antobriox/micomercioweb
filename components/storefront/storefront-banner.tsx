import Image from "next/image";
import type { ReactNode } from "react";

export function StorefrontBanner({ id, title, description, icon, badge, image = { src: "/demo/canasta-supermercado.webp", alt: "" }, className = "" }: {
  id: string; title: string; description: string; icon?: ReactNode; badge?: ReactNode; image?: { src: string; alt: string }; className?: string;
}) {
  return (
    <section aria-labelledby={id} className={`relative isolate min-h-40 overflow-hidden rounded-2xl bg-brand text-white ${className}`}>
      <div className="absolute inset-y-0 end-0 w-full sm:w-[58%]">
        <Image src={image.src} alt={image.alt} fill unoptimized={image.src.startsWith("/api/editorial/imagen/")} sizes="(min-width: 640px) 58vw, 100vw"
          className="object-cover object-[65%_46%]" />
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-brand from-45% via-brand/90 via-58% to-brand/70 sm:hidden" />
      <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-[57%] bg-accent [clip-path:polygon(0_0,100%_0,85%_100%,0_100%)] sm:block" />
      <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-[54%] bg-brand [clip-path:polygon(0_0,100%_0,85%_100%,0_100%)] sm:block" />
      <div className="relative flex items-start gap-4 px-5 py-6 sm:w-[47%] sm:px-8">
        {icon}
        <div>
          <h1 id={id} className="text-3xl leading-tight font-extrabold sm:text-4xl">{title}</h1>
          <p className="mt-2 max-w-[34ch] text-sm sm:text-base">{description}</p>
        </div>
      </div>
      {badge && <div className="relative px-5 pb-4 sm:absolute sm:inset-y-0 sm:end-5 sm:flex sm:items-center sm:p-0">{badge}</div>}
    </section>
  );
}
