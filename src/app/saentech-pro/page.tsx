import { pageMetadata } from "@/components/sites/saentech/meta";
import { ProPage } from "@/components/sites/saentech/ProPage";

export const metadata = pageMetadata(
  "Saentech PRO",
  "Redes y seguridad, software, audiovisuales y mantenimiento: conoce los servicios profesionales de Saentech.",
);

export default function SaentechPro() {
  return <ProPage />;
}
