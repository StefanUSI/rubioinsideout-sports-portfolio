import type { Localized } from "../utils/i18n";
import type { IconName } from "./icons";

export interface Service { icon: IconName; title: Localized; text: Localized; link?: string }

export const services: Service[] = [
  { icon: "users", title: { en: "Personal Coaching", de: "Persönliches Coaching" },
    text: { en: "One-on-one sessions focused on progression, technique, and overcoming mental blocks in any of the disciplines.", de: "Einzel-Sessions mit Fokus auf Fortschritt, Technik und das Überwinden mentaler Blockaden in jeder der Disziplinen." } },
  { icon: "camera", title: { en: "Content Creation", de: "Foto & Video" },
    text: { en: "Professional action sports videography and photography. Capture your best moments with high-end production.", de: "Professionelle Videografie und Fotografie im Actionsport. Halte deine besten Momente in hochwertiger Produktion fest." } },
  { icon: "waves", title: { en: "Pumpfoil Equipment Rental", de: "Pumpfoil-Ausrüstung mieten" },
    text: { en: "High-performance pumpfoiling gear available for rental. Experience the sensation of flying above the water with premium equipment.", de: "Hochwertige Pumpfoil-Ausrüstung zum Mieten. Erlebe das Gefühl, mit Premium-Material über das Wasser zu fliegen." } },
  { icon: "monitor", title: { en: "Online Video Analysis", de: "Online-Videoanalyse" },
    text: { en: "Detailed breakdown of your technique via video. Receive personalized feedback and actionable drills to level up your skills remotely.", de: "Detaillierte Analyse deiner Technik per Video. Du erhältst persönliches Feedback und konkrete Übungen, um dich aus der Ferne zu verbessern." } },
  { icon: "mountain", title: { en: "Via Ferrata San Salvatore Guide", de: "Klettersteig San Salvatore" },
    text: { en: "Professional guiding on the iconic San Salvatore Via Ferrata in Lugano. Experience one of Switzerland's most dramatic routes with expert assistance.", de: "Begleitung auf dem ikonischen Klettersteig San Salvatore in Lugano. Erlebe eine der eindrücklichsten Routen der Schweiz mit fachkundiger Führung." } },
  { icon: "home", title: { en: "Airbnb Saas-Fee Discount", de: "Airbnb-Rabatt Saas-Fee" }, link: "https://www.airbnb.com/rooms/1045804605483303017",
    text: { en: "Special accommodation discount code for Saas-Fee stays via the Airbnb listing.", de: "Spezialrabatt für Aufenthalte in Saas-Fee über das Airbnb-Inserat." } },
];
