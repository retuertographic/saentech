import type { Metadata } from "next";
import { ContactPage } from "@/components/sites/saentech/ContactPage";
import { asset } from "@/components/sites/saentech/asset";

export const metadata: Metadata = {
  title: "Contacto | Saentech Canarias - Saentech Canarias",
  description:
    "Si tienes cualquier duda, consulta o necesitas más información sobre nuestros servicios, no dudes en ponerte en contacto con nosotros.",
  icons: {
    icon: [
      { url: asset("/sites/saentech/img/cropped-favicon-saentech-32x32.png"), sizes: "32x32" },
      { url: asset("/sites/saentech/img/cropped-favicon-saentech-192x192.png"), sizes: "192x192" },
    ],
  },
};

export default function Contacto() {
  return <ContactPage />;
}
