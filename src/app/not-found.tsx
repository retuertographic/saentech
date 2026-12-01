import { pageMetadata } from "@/components/sites/saentech/meta";
import { NotFoundPage } from "@/components/sites/saentech/NotFoundPage";

export const metadata = { ...pageMetadata("Página no encontrada", "La página que buscas no existe."), robots: { index: false } };

export default function NotFound() {
  return <NotFoundPage />;
}
