import type { Localized } from "../utils/i18n";

/** Milestones in order. `sport` links the entry to its page and photo. */
export const timeline: { year: number; sport?: string; title: Localized; text: Localized }[] = [
  { year: 2014, title: { en: "The Start", de: "Der Anfang" }, text: { en: "My first time in a gym 💪", de: "Zum ersten Mal im Fitnessstudio 💪" } },
  { year: 2015, sport: "weightlifting", title: { en: "Weightlifting", de: "Gewichtheben" }, text: { en: "From the machines to free weights: squat, bench press and deadlift, five sets of five.", de: "Von den Maschinen zu freien Gewichten: Kniebeuge, Bankdrücken und Kreuzheben, fünf mal fünf." } },
  { year: 2016, sport: "calisthenics", title: { en: "Calisthenics", de: "Calisthenics" }, text: { en: "Strength and control with my own body weight.", de: "Kraft und Kontrolle mit dem eigenen Körpergewicht." } },
  { year: 2019, sport: "highlining", title: { en: "Slacklining", de: "Slacklining" }, text: { en: "First steps on the slackline.", de: "Die ersten Schritte auf der Slackline." } },
  { year: 2019, sport: "flowarts", title: { en: "Juggling", de: "Jonglieren" }, text: { en: "Practising until the balls stay in the air.", de: "Üben, bis die Bälle in der Luft bleiben." } },
  { year: 2019, sport: "skiing", title: { en: "Skiing", de: "Skifahren" }, text: { en: "The first turns on snow.", de: "Die ersten Schwünge im Schnee." } },
  { year: 2020, sport: "snowboarding", title: { en: "Snowboarding", de: "Snowboarden" }, text: { en: "A second way down the same slopes.", de: "Dieselben Pisten, nur anders." } },
  { year: 2020, sport: "iceskating", title: { en: "Ice Skating", de: "Eislaufen" }, text: { en: "Edges, turns and lots of stops.", de: "Kanten, Drehungen und viele Stopps." } },
  { year: 2024, sport: "highlining", title: { en: "Highlining", de: "Highlining" }, text: { en: "The first highline, 60 metres up.", de: "Die erste Highline, 60 Meter über dem Boden." } },
  { year: 2025, sport: "pumpfoiling", title: { en: "Pumpfoiling", de: "Pumpfoiling" }, text: { en: "Learned pumpfoiling and wingfoiling within a month.", de: "Pumpfoilen und Wingfoilen innerhalb eines Monats gelernt." } },
  { year: 2026, sport: "flowarts", title: { en: "Poi", de: "Poi" }, text: { en: "Swinging weights on a string, in rhythm.", de: "Gewichte an der Schnur schwingen, im Rhythmus." } },
];
