import { pageMetadata } from "@/components/sites/saentech/meta";
import { SaentechHome } from "@/components/sites/saentech/SaentechHome";

export const metadata = pageMetadata(
  "Home",
  "¿Por qué Confiar en Saen Tech Canarias? Saen Tech es el resultado de la suma de mucha experiencia, gran profesionalidad, sacrificio, constancia y una firme dedicación a ofrecer soluciones tecnológicas eficientes y personalizadas.",
);

export default function Home() {
  return <SaentechHome />;
}
