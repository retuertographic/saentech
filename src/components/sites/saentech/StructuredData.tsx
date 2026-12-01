import { socialLinks } from "./links";

// schema.org data from the source site's contact details, so search engines can show the
// business card (address, phone, opening hours) in local results.
const data = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Saen Tech Canarias",
  legalName: "SAENTECH CANARIAS, S.L.",
  description: "Mayorista y distribuidor informático en Canarias. Servicio técnico oficial.",
  telephone: "+34 922 616 266",
  address: {
    "@type": "PostalAddress",
    streetAddress: "C/ Tijarafe, 23, Polígono Industrial Los Majuelos",
    postalCode: "38108",
    addressLocality: "San Cristóbal de La Laguna",
    addressRegion: "Santa Cruz de Tenerife",
    addressCountry: "ES",
  },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "08:00", closes: "17:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Friday", opens: "08:00", closes: "14:00" },
  ],
  sameAs: [...new Set(socialLinks.map((s) => s.href))],
};

export function StructuredData() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
