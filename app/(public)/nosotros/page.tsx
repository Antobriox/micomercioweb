import { Award, CalendarDays, Clock3, MapPin, ShoppingCart, Store, Target, TrendingUp, UsersRound } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

import { Breadcrumbs } from "../../../components/storefront/layout";
import { PageContent } from "../../../components/storefront/page-content";
import { StorefrontBanner } from "../../../components/storefront/storefront-banner";
import { TextLink } from "../../../components/ui/primitives";
import { publishedPage } from "../../../lib/server/cms";
import { operatingWeek, storeHourGroups } from "../../../lib/server/operating";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const content = await publishedPage("nosotros");
  return {
    title: content?.seoTitle || content?.title || "Nosotros",
    description: content?.seoDescription || "Conoce Comisariato Mi Comercio en Portoviejo y consulta los horarios de atención.",
  };
}

const values = [
  { title: "Variedad", text: "Explora el surtido para tu cocina y tu hogar.", Icon: ShoppingCart },
  { title: "Calidad", text: "Consulta las presentaciones y elige lo que necesitas.", Icon: Award },
  { title: "Confianza", text: "Atención cercana y retiro de pedidos en tienda.", Icon: UsersRound },
];

export default async function AboutPage() {
  const [content, week] = await Promise.all([publishedPage("nosotros"), operatingWeek()]);
  const publishedPhoto = content?.photos[0];
  const hours = storeHourGroups(week);

  return (
    <main className="mx-auto grid max-w-[96rem] gap-5 bg-white px-4 py-5 sm:px-7 lg:px-10">
      <Breadcrumbs links={[{ label: "Nosotros" }]} />
      <figure className="m-0">
        <StorefrontBanner id="about-title" title={content?.title || "Sobre Mi Comercio"} description="Tu comisariato en Portoviejo, Manabí."
          image={publishedPhoto ? { src: `/api/editorial/imagen/${publishedPhoto.path}`, alt: publishedPhoto.alt } : { src: "/demo/fachada-ilustrativa.webp", alt: "" }}
          badge={!publishedPhoto ? <div className="hidden rounded-xl bg-white/95 px-3 py-2 shadow-sm md:block">
            <Image src="/logo/mi%20Comercio.png" alt="" width={2169} height={725} sizes="190px" className="h-auto w-36 xl:w-48" />
          </div> : undefined} />
        {!publishedPhoto && <figcaption className="mt-1.5 text-xs text-muted">Fachada ilustrativa.</figcaption>}
      </figure>

      <section aria-labelledby="about-intro" className="grid items-start gap-4 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.5fr)]">
        <div>
          <h2 id="about-intro" className="mb-3 text-2xl font-extrabold text-brand sm:text-3xl">¿Quiénes somos?</h2>
          <p className="border-s-4 border-accent ps-4 text-sm whitespace-pre-line sm:text-base">
            {content?.body || "Somos Comisariato Mi Comercio, en Portoviejo. Puedes explorar el catálogo y conocer cómo preparar tus compras para retirarlas en nuestro local."}
          </p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-3">
          {values.map(({ title, text, Icon }) => (
            <li key={title} className="flex items-start gap-3 rounded-2xl bg-canvas p-4 shadow-sm">
              <Icon size={29} strokeWidth={1.7} className="shrink-0 text-accent" aria-hidden="true" />
              <div><p className="font-display text-lg leading-tight font-extrabold text-brand">{title}</p><p className="mt-1 text-sm text-muted">{text}</p></div>
            </li>
          ))}
        </ul>
      </section>

      <div className="grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.66fr)]">
        <figure className="relative m-0 min-h-52 overflow-hidden rounded-2xl md:min-h-64">
          <Image src="/demo/canasta-supermercado.webp" alt="" fill sizes="(min-width: 1280px) 34vw, (min-width: 768px) 48vw, 95vw"
            className="object-cover object-[66%_center]" />
        </figure>
        <div className="grid content-start gap-4">
          <section aria-labelledby="mission-title">
            <h2 id="mission-title" className="mb-2 flex items-center gap-2 text-xl font-extrabold text-brand sm:text-2xl">
              <Target size={27} className="shrink-0 text-accent" aria-hidden="true" /> Nuestra misión
            </h2>
            <p className="rounded-xl bg-canvas p-4 text-sm">Facilitar las compras de las familias de Portoviejo con un surtido para el hogar y atención cercana.</p>
          </section>
          <section aria-labelledby="vision-title">
            <h2 id="vision-title" className="mb-2 flex items-center gap-2 text-xl font-extrabold text-brand sm:text-2xl">
              <TrendingUp size={27} className="shrink-0 text-accent" aria-hidden="true" /> Nuestra visión
            </h2>
            <p className="rounded-xl bg-canvas p-4 text-sm">Ser un comisariato de referencia en Portoviejo por su variedad y servicio.</p>
          </section>
        </div>
        <aside aria-labelledby="our-store" className="space-y-3 rounded-2xl bg-canvas p-4 shadow-sm md:col-span-2 xl:col-span-1">
          <h2 id="our-store" className="flex items-center gap-2 text-xl font-extrabold text-brand"><Store size={23} aria-hidden="true" /> Nuestra tienda</h2>
          <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-1">
            <div className="flex gap-3 text-sm">
              <MapPin size={21} className="shrink-0 text-accent" aria-hidden="true" />
              <div><p className="font-bold text-brand">Portoviejo, Manabí</p><TextLink href="/contacto">Información de contacto</TextLink></div>
            </div>
            <div className="flex gap-3 text-sm">
              <Clock3 size={21} className="shrink-0 text-accent" aria-hidden="true" />
              <div>
                <p className="font-bold text-brand">Horario habitual de atención</p>
                {hours.length > 0 && <ul className="mt-1 space-y-1 text-muted">{hours.map(({ label, span }) => (
                  <li key={label}>{label} · {span}</li>
                ))}</ul>}
                <TextLink href="/horarios">Consultar horarios</TextLink>
              </div>
            </div>
            <div className="flex gap-3 text-sm">
              <CalendarDays size={21} className="shrink-0 text-accent" aria-hidden="true" />
              <div><p className="font-bold text-brand">Retiro de pedidos</p><p className="text-muted">En nuestra tienda física.</p></div>
            </div>
          </div>
        </aside>
      </div>

      {content && (content.pairs.length > 0 || content.photos.length > 0) && (
        <section aria-labelledby="about-gallery">
          <h2 id="about-gallery" className="mb-3 text-2xl font-extrabold text-brand">Historia y galería</h2>
          <PageContent content={{ ...content, body: "" }} slug="nosotros" />
        </section>
      )}
    </main>
  );
}
