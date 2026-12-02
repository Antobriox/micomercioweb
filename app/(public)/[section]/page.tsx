import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageContent } from "../../../components/storefront/page-content";
import { isCmsSlug } from "../../../lib/editorial/cms";
import { publishedPage } from "../../../lib/server/cms";
import { StorePage } from "../../../components/storefront/layout";
import { Card, TextLink } from "../../../components/ui/primitives";

const informationalPages = {
  "como-comprar": { title: "Cómo comprar", text: "En la operación comercial, los pedidos se reservan para retiro el mismo día. El pago y la facturación se realizan únicamente en caja." },
  "preguntas-frecuentes": { title: "Preguntas frecuentes", text: "El importe mostrado durante la compra es un total estimado. La demostración utiliza datos de prueba." },
  privacidad: { title: "Privacidad", text: "El aviso oficial de privacidad está pendiente de revisión y publicación." },
  condiciones: { title: "Condiciones", text: "Las condiciones oficiales están pendientes de revisión y publicación." },
  "servicio-no-disponible": { title: "Servicio no disponible", text: "Vuelve al inicio para seguir navegando o intenta más tarde." },
} as const;

type PageProps = {
  params: Promise<{ section: string }>;
};

function isKey<T extends object>(value: string, map: T): value is Extract<keyof T, string> {
  return Object.hasOwn(map, value);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { section } = await params;
  if (isKey(section, informationalPages)) {
    const content = isCmsSlug(section) ? await publishedPage(section) : null;
    return { title: content?.seoTitle || content?.title || informationalPages[section].title, description: content?.seoDescription || undefined };
  }
  return {};
}

export default async function SectionPage({ params }: PageProps) {
  const { section } = await params;
  if (isKey(section, informationalPages)) {
    const { title, text } = informationalPages[section];
    const slug = isCmsSlug(section) ? section : null;
    const content = slug ? await publishedPage(slug) : null;
    return <StorePage title={content?.title ?? title}><Card className="space-y-4">
      {content && slug ? <PageContent content={content} slug={slug} /> : <p>{text}</p>}
      <TextLink href="/">Volver al inicio</TextLink></Card></StorePage>;
  }
  notFound();
}
