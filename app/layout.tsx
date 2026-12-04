import type { Metadata } from "next";
import { Inter, Sora, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import "./fx.css";
import AvisoCookies from "@/components/AvisoCookies";
import Movimiento from "@/components/anim/Movimiento";
import Cabecera from "@/components/fx/Cabecera";
import Pie from "@/components/fx/Pie";
import WhatsApp from "@/components/cr/WhatsApp";
import Terceros from "@/components/cr/Terceros";
import { MARCA, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/site";

const texto = Inter({ variable: "--font-texto", subsets: ["latin"] });
const titulo = Sora({ variable: "--font-titulo", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-cifra", subsets: ["latin"] });
const serif = Instrument_Serif({ variable: "--font-serif", subsets: ["latin"], weight: "400", style: "italic" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: { title: SITE_TITLE, description: SITE_DESCRIPTION, url: SITE_URL, siteName: MARCA, locale: "es_ES", type: "website", images: [{ url: "/og-compartir.png", width: 1200, height: 630, alt: "CrmActiva: implementación de CRM HubSpot para pymes" }] },
  twitter: { card: "summary_large_image", images: ["/og-compartir.png"] },
  alternates: { canonical: "./" },
  robots: { index: true, follow: true },
};

const FICHA = {
  "@context": "https://schema.org", "@type": "ProfessionalService", name: "CrmActiva | Implementación CRM HubSpot Pymes", url: `${SITE_URL}/`,
  description: "Implementación, configuración e integración de CRM para pymes.", telephone: "+34623201011",
  address: { "@type": "PostalAddress", streetAddress: "Calle Blasco de Garay 63, Local 2", addressLocality: "Madrid", postalCode: "28015", addressRegion: "Madrid", addressCountry: "ES" },
  areaServed: "España", hasMap: "https://maps.google.com/?q=Calle+Blasco+de+Garay+63+Chamberí+Madrid",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${texto.variable} ${titulo.variable} ${mono.variable} ${serif.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FICHA) }} />
        <Movimiento>
          <Cabecera />
          {children}
          <Pie />
          <WhatsApp />
          <Terceros />
          <AvisoCookies />
        </Movimiento>
      </body>
    </html>
  );
}
