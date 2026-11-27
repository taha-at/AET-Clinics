import { contact, doctors, site } from "@/lib/site";

function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function ClinicJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalClinic",
        "@id": `${site.url}/#clinic`,
        name: site.name,
        description: site.description,
        url: site.url,
        image: `${site.url}/images/aet-clinic-facility.jpg`,
        telephone: contact.phoneDisplayAhmed,
        email: contact.email,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Sheikh Zayed City",
          addressRegion: "Giza",
          addressCountry: "EG",
        },
        openingHours: "Mo-Su 10:00-20:00",
        medicalSpecialty: ["Neurosurgery", "Psychiatry"],
      },
      {
        "@type": "Physician",
        "@id": `${site.url}/#dr-ahmed-nageeb`,
        name: doctors[0].name,
        description: doctors[0].bio,
        medicalSpecialty: "Neurosurgery",
        telephone: contact.phoneDisplayAhmed,
        url: `${site.url}/neurosurgery`,
        image: `${site.url}/images/dr-nageeb-suite.jpg`,
        worksFor: { "@id": `${site.url}/#clinic` },
      },
      {
        "@type": "Physician",
        "@id": `${site.url}/#dr-ebrahim-taha`,
        name: doctors[1].name,
        description: doctors[1].bio,
        medicalSpecialty: "Psychiatry",
        telephone: contact.phoneDisplayEbrahim,
        url: `${site.url}/psychiatry`,
        image: `${site.url}/images/dr-ebrahim-taha.jpg`,
        worksFor: { "@id": `${site.url}/#clinic` },
      },
    ],
  };

  return <JsonLdScript data={data} />;
}

export interface FaqJsonLdItem {
  question: string;
  answer: string;
}

export function FaqJsonLd({ items }: { items: FaqJsonLdItem[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return <JsonLdScript data={data} />;
}

