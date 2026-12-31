/** schema.org descriptions, so search engines and AI assistants know who and what a page is about. */
import type { Service } from "../data/services";
import { site } from "../data/site";
import { href, type Locale } from "./i18n";

const personId = `${site.url}/#stefan-carlen`;
const websiteId = `${site.url}/#website`;

const person = {
  "@type": "Person",
  "@id": personId,
  name: site.author,
  alternateName: site.brand,
  jobTitle: site.jobTitle,
  url: site.url,
  homeLocation: { "@type": "Country", name: "Switzerland" },
  knowsLanguage: ["de", "en"],
  knowsAbout: ["Skiing", "Snowboarding", "Highlining", "Slacklining", "Pumpfoiling", "Freediving", "Inline skating", "Ice skating", "Surfskating", "Mountaineering", "Via ferrata", "Calisthenics", "Weightlifting", "Juggling", "Handstand"],
  hasCredential: [["Ski instructor certificate", "Swiss Snowsports"], ["Ski instructor certificate", "SSBS"], ["Snowboard instructor certificate, Level 2", "SSBS"], ["Freediver, Level 2", "AIDA International"]].map(([title, issuer]) => ({
    "@type": "EducationalOccupationalCredential", name: title, credentialCategory: "certificate", recognizedBy: { "@type": "Organization", name: issuer },
  })),
  sameAs: Object.values(site.social),
};

export const serviceData = (locale: Locale, service: Service) => ({
  "@type": "Service",
  name: service.title[locale],
  description: service.text[locale],
  url: new URL(href(locale, service.page ?? "/services"), site.url).href,
  provider: { "@id": personId },
  areaServed: service.area === "Worldwide" ? service.area : { "@type": service.area ? "City" : "Country", name: service.area ?? "Switzerland" },
});

interface Page { locale: Locale; url: string; home: string; title: string; description: string; image: string; name: string | undefined; extra: object[] }

/** One connected graph per page: the person, the website, this page and whatever it offers. */
export const graph = ({ locale, url, home, title, description, image, name, extra }: Page) => ({
  "@context": "https://schema.org",
  "@graph": [
    person,
    { "@type": "WebSite", "@id": websiteId, name: site.brand, url: site.url, inLanguage: ["en", "de"], publisher: { "@id": personId } },
    {
      "@type": name ? "WebPage" : "ProfilePage", "@id": url, url, name: title, description, inLanguage: locale, primaryImageOfPage: image,
      isPartOf: { "@id": websiteId }, author: { "@id": personId }, ...(!name && { mainEntity: { "@id": personId } }),
    },
    ...(name
      ? [{ "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: site.author, item: home },
          { "@type": "ListItem", position: 2, name, item: url },
        ] }]
      : []),
    ...extra,
  ],
});
