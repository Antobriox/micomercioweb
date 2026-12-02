import { ArrowRight, Clock3, Mail, MapPin, Phone, Store } from "lucide-react";
import type { Metadata } from "next";

import { Breadcrumbs } from "../../../components/storefront/layout";
import { PageContent } from "../../../components/storefront/page-content";
import { StorefrontBanner } from "../../../components/storefront/storefront-banner";
import { TextLink } from "../../../components/ui/primitives";
import { publishedPage } from "../../../lib/server/cms";
import { operatingWeek, storeHourGroups } from "../../../lib/server/operating";

export const dynamic = "force-dynamic";

const description = "Consulta la ubicación, los canales de atención y el horario de nuestra tienda en Portoviejo.";

export async function generateMetadata(): Promise<Metadata> {
  const content = await publishedPage("contacto");
  return {
    title: content?.seoTitle || content?.title || "Contacto",
    description: content?.seoDescription || description,
  };
}

export default async function ContactPage() {
  const [content, week] = await Promise.all([publishedPage("contacto"), operatingWeek()]);
  const hours = storeHourGroups(week);
  const photo = content?.photos[0];
  const showEditorial = content && (content.body || content.pairs.length > 0 || content.photos.length > 0);

  return (
    <main className="mx-auto grid max-w-[96rem] gap-5 bg-white px-4 py-5 sm:px-7 lg:px-10">
      <Breadcrumbs links={[{ label: "Contacto" }]} />

      <figure className="m-0">
        <StorefrontBanner
          id="contact-title"
          title={content?.title || "Contacto"}
          description={description}
          icon={<Mail className="mt-1 hidden size-9 shrink-0 min-[380px]:block sm:size-10" aria-hidden="true" />}
          image={photo ? { src: `/api/editorial/imagen/${photo.path}`, alt: photo.alt } : { src: "/demo/fachada-ilustrativa.webp", alt: "" }}
        />
        {!photo && <figcaption className="mt-1.5 text-xs text-muted">Fachada ilustrativa.</figcaption>}
      </figure>

      <div className="grid items-stretch gap-4 md:grid-cols-2 xl:grid-cols-3">
        <section aria-labelledby="contact-location" className="space-y-4 rounded-2xl bg-canvas p-5 shadow-sm sm:p-6">
          <h2 id="contact-location" className="flex items-center gap-3 text-xl font-extrabold text-brand">
            <MapPin size={26} className="shrink-0 text-accent" aria-hidden="true" /> Ubicación
          </h2>
          <address className="space-y-1 not-italic">
            <p className="font-bold text-brand">Portoviejo, Manabí</p>
            <p className="text-sm wrap-anywhere whitespace-pre-line text-muted">
              {content?.address || "La dirección exacta se publicará cuando esté confirmada."}
            </p>
          </address>
          {content?.map && <TextLink className="gap-2" href={content.map}>Ver ubicación en el mapa <ArrowRight size={16} aria-hidden="true" /></TextLink>}
          <p className="flex items-center gap-2 border-t border-brand/15 pt-3 text-sm text-muted">
            <Store size={19} className="shrink-0 text-accent" aria-hidden="true" /> Retiro de pedidos en tienda
          </p>
        </section>

        <section aria-labelledby="contact-channels" className="space-y-4 rounded-2xl bg-canvas p-5 shadow-sm sm:p-6">
          <h2 id="contact-channels" className="flex items-center gap-3 text-xl font-extrabold text-brand">
            <Mail size={26} className="shrink-0 text-accent" aria-hidden="true" /> Canales de atención
          </h2>
          {content?.phone || content?.email ? (
            <address className="flex flex-col items-start gap-1 not-italic">
              {content.phone && <TextLink className="min-w-0 gap-2" href={`tel:${content.phone.replace(/[^\d+]/g, "")}`}>
                <Phone size={18} className="shrink-0 text-accent" aria-hidden="true" /> {content.phone}
              </TextLink>}
              {content.email && <TextLink className="min-w-0 gap-2" href={`mailto:${content.email}`}>
                <Mail size={18} className="shrink-0 text-accent" aria-hidden="true" /> <span className="wrap-anywhere">{content.email}</span>
              </TextLink>}
            </address>
          ) : <p className="text-sm text-muted">El teléfono y el correo oficiales se publicarán cuando estén confirmados.</p>}
        </section>

        <section aria-labelledby="contact-hours" className="space-y-4 rounded-2xl bg-canvas p-5 shadow-sm sm:p-6 md:col-span-2 xl:col-span-1">
          <h2 id="contact-hours" className="flex items-center gap-3 text-xl font-extrabold text-brand">
            <Clock3 size={26} className="shrink-0 text-accent" aria-hidden="true" /> Horario de atención
          </h2>
          {hours.length > 0 ? (
            <dl className="divide-y divide-brand/15 text-sm">
              {hours.map(({ label, span }) => (
                <div key={label} className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-2">
                  <dt className="font-semibold text-brand">{label}</dt>
                  <dd className="text-muted tabular-nums">{span}</dd>
                </div>
              ))}
            </dl>
          ) : <p className="text-sm text-muted">El horario habitual de la tienda no está disponible en este momento.</p>}
          <TextLink className="gap-2" href="/horarios">Consultar todos los horarios <ArrowRight size={16} aria-hidden="true" /></TextLink>
        </section>
      </div>

      {showEditorial && <section aria-label="Información adicional" className="rounded-2xl border border-brand/15 p-5 sm:p-6">
        <PageContent content={content} slug="contacto" showContact={false} />
      </section>}
    </main>
  );
}
