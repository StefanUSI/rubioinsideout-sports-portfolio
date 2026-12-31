import type { Localized } from "../utils/i18n";
import type { IconName } from "./icons";

export type ServiceId = "coaching" | "media" | "pumpfoil" | "analysis" | "viaferrata" | "airbnb";
export interface Service { id: ServiceId; icon: IconName; title: Localized; text: Localized; link?: string; /** Page of this site that says more. */ page?: string; /** Where it takes place, if not all over Switzerland. */ area?: string }

export const services: Service[] = [
  { id: "coaching", icon: "users", title: { en: "Personal Coaching", de: "Persönliches Coaching" },
    text: { en: "One-on-one sessions in any of my sports. We work on your next step, whether that is technique or the nerves before it.", de: "Einzelstunden in jeder meiner Sportarten. Wir arbeiten an deinem nächsten Schritt, ob das die Technik ist oder die Nervosität davor." } },
  { id: "media", icon: "camera", title: { en: "Photo and Video", de: "Foto und Video" },
    text: { en: "I film and photograph action sports. Useful if you want good footage of yourself, your team or your event.", de: "Ich filme und fotografiere Actionsport. Praktisch, wenn du gute Aufnahmen von dir, deinem Team oder deinem Anlass willst." } },
  { id: "pumpfoil", icon: "waves", page: "/pumpfoiling", area: "Lugano", title: { en: "Pumpfoil Rental", de: "Pumpfoil mieten" },
    text: { en: "Rent a complete pumpfoil and try flying above the water before you buy your own gear.", de: "Miete ein komplettes Pumpfoil und probier das Fliegen über dem Wasser aus, bevor du dir eigenes Material kaufst." } },
  { id: "analysis", icon: "monitor", area: "Worldwide", title: { en: "Online Video Analysis", de: "Videoanalyse online" },
    text: { en: "Send me a video of your technique. You get feedback on what to change and exercises to practise it, wherever you live.", de: "Schick mir ein Video von deiner Technik. Du bekommst eine Rückmeldung, was du ändern kannst, und Übungen dazu, egal wo du wohnst." } },
  { id: "viaferrata", icon: "mountain", page: "/viaferrata", area: "Lugano", title: { en: "Via Ferrata San Salvatore", de: "Klettersteig San Salvatore" },
    text: { en: "I take you up the via ferrata on the San Salvatore above Lugano, with the lake below you all the way.", de: "Ich begleite dich auf dem Klettersteig am San Salvatore über Lugano, mit dem See im Rücken." } },
  { id: "airbnb", icon: "home", title: { en: "Stay in Saas-Fee", de: "Übernachten in Saas-Fee" }, link: "https://www.airbnb.com/rooms/1045804605483303017",
    text: { en: "A discount for stays in Saas-Fee, booked through the listing on Airbnb.", de: "Ein Rabatt für Aufenthalte in Saas-Fee, buchbar über das Inserat auf Airbnb." } },
];
