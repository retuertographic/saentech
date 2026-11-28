import { CatalogPage } from "@/components/sites/saentech/CatalogPage";
import { pageMetadata } from "@/components/sites/saentech/meta";

export const metadata = pageMetadata(
  "Catálogo",
  "Catálogo de productos tecnológicos de Saentech Canarias: lo último en soluciones digitales, equipos de alto rendimiento y dispositivos inteligentes.",
);

export default function Catalogo() {
  return <CatalogPage />;
}
