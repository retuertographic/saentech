import { AboutPage } from "@/components/sites/saentech/AboutPage";
import { pageMetadata } from "@/components/sites/saentech/meta";

export const metadata = pageMetadata(
  "Conócenos",
  "Contamos con un equipo comprometido, instalaciones de más de 500 metros cuadrados y disponemos un gran servicio de pre-venta, post-venta y servicio técnico profesional.",
);

export default function Conocenos() {
  return <AboutPage />;
}
