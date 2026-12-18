import { site } from "@/lib/site";
import { services } from "@/lib/content";
import { img } from "@/lib/images";

/** Données structurées Schema.org — aident Google à comprendre l'entreprise (SEO local). */
export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": `${site.url}/#entreprise`,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    email: site.email,
    ...(site.phone ? { telephone: `+1-${site.phone.replace(/\D/g, "").replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3")}` } : {}),
    image: `${site.url}${img.hero}`,
    logo: `${site.url}/logo-groupe-amk.png`,
    description: site.description,
    identifier: { "@type": "PropertyValue", propertyID: "Licence RBQ", value: site.rbq },
    address: { "@type": "PostalAddress", addressRegion: "QC", addressCountry: "CA" },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Laurentides" },
      ...site.cities.map((c) => ({ "@type": "City", name: c })),
    ],
    knowsLanguage: "fr-CA",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services de construction et rénovation",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.short },
      })),
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
