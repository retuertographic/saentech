import { ContactPage } from "@/components/sites/saentech/ContactPage";
import { pageMetadata } from "@/components/sites/saentech/meta";

export const metadata = pageMetadata(
  "Contacto",
  "Si tienes cualquier duda, consulta o necesitas más información sobre nuestros servicios, no dudes en ponerte en contacto con nosotros.",
);

export default function Contacto() {
  return <ContactPage />;
}
