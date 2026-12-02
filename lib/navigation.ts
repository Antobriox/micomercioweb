import { BookOpen, CircleHelp, House, LayoutGrid, LockKeyhole, Mail, ShieldCheck, ShoppingCart, Tag, UsersRound } from "lucide-react";

export const mainNavigation = [
  { href: "/", label: "Inicio", Icon: House },
  { href: "/catalogo", label: "Catálogo", Icon: BookOpen },
  { href: "/categorias", label: "Categorías", Icon: LayoutGrid },
  { href: "/promociones", label: "Promociones", Icon: Tag },
  { href: "/nosotros", label: "Nosotros", Icon: UsersRound },
  { href: "/contacto", label: "Contacto", Icon: Mail },
] as const;

export const helpNavigation = [
  { href: "/preguntas-frecuentes", label: "Preguntas frecuentes", Icon: CircleHelp },
  { href: "/como-comprar", label: "Cómo comprar", Icon: ShoppingCart },
  { href: "/condiciones", label: "Términos y condiciones", Icon: ShieldCheck },
  { href: "/privacidad", label: "Política de privacidad", Icon: LockKeyhole },
] as const;
