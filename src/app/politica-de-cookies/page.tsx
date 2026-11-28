import { LegalPage } from "@/components/sites/saentech/LegalPage";
import { pageMetadata } from "@/components/sites/saentech/meta";
import { cookiesPolicy } from "@/components/sites/saentech/pagesData";

export const metadata = pageMetadata("Política de cookies", "Política de cookies de Saentech Canarias, S.L.");

export default function PoliticaCookies() {
  return <LegalPage title="Política Cookies" blocks={cookiesPolicy} size="lg" />;
}
