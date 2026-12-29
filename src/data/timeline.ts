import type { Localized } from "../utils/i18n";

/** Milestones in order. `sport` links the entry to its page and photo. */
export const timeline: { year: number; sport?: string; title: Localized; text: Localized }[] = [
  { year: 2014, title: { en: "The Start", de: "Der Anfang" }, text: { en: "Entering the gym for the first time.", de: "Zum ersten Mal im Fitnessstudio." } },
  { year: 2015, sport: "weightlifting", title: { en: "Weightlifting", de: "Gewichtheben" }, text: { en: "Away from machines to free weights and the Big 3 lifts, training 5x5.", de: "Weg von Maschinen, hin zu freien Gewichten und den drei Grundübungen im 5x5-Training." } },
  { year: 2016, sport: "calisthenics", title: { en: "Calisthenics", de: "Calisthenics" }, text: { en: "Building bodyweight control, mobility and strength.", de: "Körperkontrolle, Beweglichkeit und Kraft aufbauen." } },
  { year: 2019, sport: "highlining", title: { en: "Slacklining", de: "Slacklining" }, text: { en: "Stepping onto the line and testing balance.", de: "Auf die Leine steigen und das Gleichgewicht testen." } },
  { year: 2019, sport: "flowarts", title: { en: "Juggling", de: "Jonglieren" }, text: { en: "Practicing flow, rhythm and coordination with props.", de: "Flow, Rhythmus und Koordination mit Bällen üben." } },
  { year: 2019, sport: "skiing", title: { en: "Skiing", de: "Skifahren" }, text: { en: "Carving down mountain slopes.", de: "Die ersten Schwünge auf der Piste." } },
  { year: 2020, sport: "snowboarding", title: { en: "Snowboarding", de: "Snowboarden" }, text: { en: "Riding powder and freestyle terrain.", de: "Unterwegs im Powder und im Freestyle-Gelände." } },
  { year: 2020, sport: "iceskating", title: { en: "Ice Skating", de: "Eislaufen" }, text: { en: "Glide and edge work on frozen surfaces.", de: "Gleiten und Kantenarbeit auf dem Eis." } },
  { year: 2024, sport: "highlining", title: { en: "Highlining", de: "Highlining" }, text: { en: "First steps on a highline.", de: "Erste Schritte auf einer Highline." } },
  { year: 2025, sport: "pumpfoiling", title: { en: "Pumpfoiling", de: "Pumpfoiling" }, text: { en: "Learning pumpfoiling and wingfoiling within a month.", de: "Pumpfoilen und Wingfoilen innerhalb eines Monats gelernt." } },
  { year: 2026, sport: "flowarts", title: { en: "Poi", de: "Poi" }, text: { en: "Light and fluid spinning flow.", de: "Leichter, fliessender Flow mit schwingenden Poi." } },
];
