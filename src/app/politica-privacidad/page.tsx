import { LegalPage } from "@/components/sites/saentech/LegalPage";
import { pageMetadata } from "@/components/sites/saentech/meta";
import { privacyPolicy } from "@/components/sites/saentech/pagesData";

export const metadata = pageMetadata("Política de privacidad", "Política de privacidad de Saentech Canarias, S.L.");

export default function PoliticaPrivacidad() {
  return <LegalPage title="Política de privacidad" blocks={privacyPolicy} size="sm" />;
}
