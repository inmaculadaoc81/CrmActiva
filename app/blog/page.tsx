import type { Metadata } from "next";
import TarjetaArticulo from "@/components/TarjetaArticulo";
import { listaArticulos, type Articulo } from "@/lib/blog";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "Blog de HubSpot CRM y ventas para pymes | CrmActiva",
  description: "Guías claras sobre HubSpot CRM: embudo de ventas, importación de contactos, asignación de leads, informes y previsión. CrmActiva, Madrid y toda España.",
  alternates: { canonical: "/blog" },
};

export default async function Blog() {
  let articulos: Articulo[] = [];
  try { articulos = await listaArticulos(); } catch (e) {
    // Al compilar se tolera; en marcha se lanza para que Vercel siga sirviendo la copia anterior.
    if (process.env.NEXT_PHASE !== "phase-production-build") throw e;
  }
  return (
    <main className="cr-blog">
      <div className="cr-encabezado">
        <h1 className="cr-h2">Guías de CRM <em>para pymes.</em></h1>
        <p>Ideas prácticas para vender con orden.</p>
      </div>
      {articulos.length ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{articulos.map((a) => <TarjetaArticulo key={a.slug} a={a} />)}</div>
      ) : (
        <p className="text-center text-[#4c6b5e]">Estamos preparando las guías. Vuelve en unos minutos.</p>
      )}
    </main>
  );
}
