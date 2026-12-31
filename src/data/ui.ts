/**
 * Interface text. `de` is typed against `en`, so a missing or extra key is a
 * type error. Longer content lives in src/content and the other data files.
 */
import type { Locale } from "../utils/i18n";

const en = {
  skipToContent: "Skip to content",
  nav: {
    label: "Main navigation", handstands: "Handstands & Travel", videos: "Videos", about: "About", services: "Services",
    sports: "Sports", openMenu: "Open menu", closeMenu: "Close menu", language: "Language", youtube: "YouTube channel", instagram: "Instagram profile",
  },
  motion: { pause: "Pause motion", play: "Play video and motion", next: "Another video", previous: "Previous video" },
  home: {
    title: "Stefan Carlen | RubioInsideOut: Sports, Videos, Coaching",
    description: "Stefan Carlen, known as RubioInsideOut, is a multi-sport athlete from Switzerland: skiing, highlining, freediving, skating, handstands and coaching.",
    intro: "I'm Stefan Carlen, a multi-sport athlete from Switzerland. I ski and snowboard in Saas-Fee, pumpfoil in Lugano and take my inline skates along when I travel. You can [rent a pumpfoil](pumpfoiling) from me or [book coaching](services).",
    disciplines: ["My", "Sports"],
    disciplinesText: "On snow, water, rock and asphalt. Pick one and see how it works.",
    captures: ["From", "YouTube"],
    capturesText: "A few videos to start with. There are more in the library.",
    allVideos: "All videos",
    aboutHeading: "About Me",
    about: [
      "I'm Stefan Carlen from Switzerland. Online you'll find me as [RubioInsideOut](instagram). In 2014 I went to a gym for the first time, and I have kept adding sports ever since: [calisthenics](calisthenics), [slacklining](highlining), [skiing](skiing), [snowboarding](snowboarding), [freediving](freediving), [pumpfoiling](pumpfoiling) and a few more.",
      "What you learn in one sport often helps in the next one, so starting from zero gets easier with time. I film a lot of it for YouTube, and I pass on what I know in coaching sessions.",
    ],
    portraitAlt: "Stefan Carlen standing at a lake shore",
    timelineHeading: "The Journey",
  },
  sport: {
    artOf: "The art of", skills: "What it takes", gear: "What You Need", videos: "Videos", related: "Related Sports", all: "All sports", offer: "Want to try it?", certified: "Certified",
    skill: { strength: "Strength", endurance: "Endurance", technique: "Technique", mentalGame: "Mental Game" },
    outOfFive: "out of 5",
    map: { heading: ["Skated", "Around the World"], text: "Cities I have skated in" },
  },
  handstands: {
    name: "Handstands", wordmark: ["Hand", "stands"],
    title: "Handstands Around the World | Stefan Carlen",
    description: "Stefan Carlen doing handstands at Machu Picchu, on the Salar de Uyuni, in Cartagena and many more places, sorted by country on a world map.",
    card: "Upside down on mountains, beaches and ruins around the world.",
    tagline: "The world upside down",
    intro: "I do a handstand almost everywhere I travel: on salt flats, at glacier lakes, under waterfalls, next to ruins. Uneven ground, wind and thin air make it harder, and that is half the fun.",
    byRegion: "Filter by world area", byCountry: "Filter by country", all: "All", photo: "photo", photos: "photos",
    map: "Map of the handstands", mapHint: "Pick a picture on the map", wholeMap: "Whole map",
    alt: "Handstand:",
    viewer: "Photo viewer", close: "Close", previous: "Previous photo", next: "Next photo",
  },
  videos: {
    title: "All Sports Videos | Stefan Carlen",
    description: "All videos by Stefan Carlen in one place: city skating, skiing, highlining, freediving, mountaineering in Bolivia, calisthenics and more.",
    heading: ["Video", "Library"],
    text: "Everything I have put online so far, sorted by sport.",
    filter: "Filter by sport", all: "All", play: "Play", privacy: "Playing a video loads it from YouTube.",
  },
  services: {
    title: "Coaching, Pumpfoil Rental, Via Ferrata | Stefan Carlen",
    description: "Book Stefan Carlen in Switzerland: one-on-one coaching, online video analysis, pumpfoil rental, via ferrata in Lugano, sports photos and video.",
    heading: ["Work", "with me"],
    text: "I coach, I film, and I rent out pumpfoil gear. Tell me what you have in mind and I'll get back to you.",
    ask: "Get in touch", airbnb: "View on Airbnb",
  },
  synergy: {
    heading: ["Sports", "Synergy", "Map"],
    text: "Skills carry over. If you can hold an edge on skis, you learn it faster on inline skates, and balance from the slackline helps almost everywhere. This map shows which of my sports have most in common.",
    hint: "Select a sport to see what it connects to.",
    groups: { all: "All Disciplines", winter: "Winter Sports", board: "Board / Wheel Sports", extreme: "Extreme / Outdoor", strength: "Strength & Body" },
    direct: "Similar movements", universal: "Helps everywhere", connects: "goes well with", open: "Open page",
  },
  contact: {
    heading: "Get in Touch", name: "Name", email: "Email", subject: "Subject", message: "Message",
    namePlaceholder: "Your name", emailPlaceholder: "your@email.com", subjectPlaceholder: "What's this about?", messagePlaceholder: "Type your message here...",
    send: "Send Message", sending: "Sending...", success: "Message sent successfully!", error: "Something went wrong. Please try again.",
    thanksTitle: "Thank you | RubioInsideOut", thanksText: "Your message has arrived. I'll get back to you soon.", home: "Back to the home page",
  },
  whereabouts: { heading: ["Where to", "Find Me"], text: "Home is Switzerland, but not always the same corner of it.", now: "This time of year", contact: "Get in touch" },
  whatsapp: { greeting: "Hi Stefan, ", subject: "WhatsApp", message: "Hi Stefan, can we chat on WhatsApp? My number: " },
  footer: { rights: "All Rights Reserved.", legal: "Legal Notice", privacy: "Privacy Policy" },
  notFound: { title: "Page not found | RubioInsideOut", heading: "Lost your balance?", text: "This page does not exist or has moved." },
};

type Shape<T> = { [K in keyof T]: T[K] extends string ? string : T[K] extends string[] ? string[] : Shape<T[K]> };

const de: Shape<typeof en> = {
  skipToContent: "Zum Inhalt springen",
  nav: {
    label: "Hauptnavigation", handstands: "Handstände & Reisen", videos: "Videos", about: "Über mich", services: "Angebot",
    sports: "Sportarten", openMenu: "Menü öffnen", closeMenu: "Menü schliessen", language: "Sprache", youtube: "YouTube-Kanal", instagram: "Instagram-Profil",
  },
  motion: { pause: "Bewegung anhalten", play: "Video und Bewegung abspielen", next: "Anderes Video", previous: "Vorheriges Video" },
  home: {
    title: "Stefan Carlen | RubioInsideOut: Sport, Videos, Coaching",
    description: "Stefan Carlen, bekannt als RubioInsideOut, ist Multisportler aus der Schweiz: Skifahren, Highlining, Freitauchen, Skating, Handstände und Coaching.",
    intro: "Ich bin Stefan Carlen, Multisportler aus der Schweiz. In Saas-Fee fahre ich Ski und Snowboard, in Lugano bin ich auf dem Pumpfoil, und auf Reisen kommen die Inlineskates mit. Bei mir kannst du ein [Pumpfoil mieten](pumpfoiling) oder ein [Coaching buchen](services).",
    disciplines: ["Meine", "Sportarten"],
    disciplinesText: "Auf Schnee, Wasser, Fels und Asphalt. Such dir etwas aus und schau, wie es geht.",
    captures: ["Von", "YouTube"],
    capturesText: "Ein paar Videos für den Anfang. Mehr davon gibt es in der Übersicht.",
    allVideos: "Alle Videos",
    aboutHeading: "Über mich",
    about: [
      "Ich bin Stefan Carlen aus der Schweiz. Online findest du mich als [RubioInsideOut](instagram). 2014 war ich zum ersten Mal in einem Fitnessstudio, und seither kommt immer wieder ein Sport dazu: [Calisthenics](calisthenics), [Slacklining](highlining), [Skifahren](skiing), [Snowboarden](snowboarding), [Freitauchen](freediving), [Pumpfoiling](pumpfoiling) und noch ein paar mehr.",
      "Was man in einem Sport lernt, hilft oft im nächsten. Darum wird es mit der Zeit einfacher, bei null anzufangen. Vieles davon filme ich für YouTube, und in Coachings gebe ich weiter, was ich weiss.",
    ],
    portraitAlt: "Stefan Carlen am Ufer eines Sees",
    timelineHeading: "Der Weg",
  },
  sport: {
    artOf: "Die Kunst,", skills: "Was es braucht", gear: "Was du brauchst", videos: "Videos", related: "Verwandte Sportarten", all: "Alle Sportarten", offer: "Willst du es ausprobieren?", certified: "Zertifiziert",
    skill: { strength: "Kraft", endurance: "Ausdauer", technique: "Technik", mentalGame: "Mentale Stärke" },
    outOfFive: "von 5",
    map: { heading: ["Skaten", "rund um die Welt"], text: "Städte, in denen ich gefahren bin" },
  },
  handstands: {
    name: "Handstände", wordmark: ["Hand", "stände"],
    title: "Handstände rund um die Welt | Stefan Carlen",
    description: "Stefan Carlen im Handstand am Machu Picchu, auf dem Salar de Uyuni, in Cartagena und an vielen anderen Orten, nach Land sortiert auf der Weltkarte.",
    card: "Kopfüber auf Bergen, an Stränden und vor Ruinen rund um die Welt.",
    tagline: "Die Welt steht kopf",
    intro: "Fast überall, wo ich hinreise, mache ich einen Handstand: in der Salzwüste, an Gletscherseen, unter Wasserfällen, neben Ruinen. Unebener Boden, Wind und dünne Luft machen es schwieriger, und genau das macht Spass.",
    byRegion: "Nach Weltregion filtern", byCountry: "Nach Land filtern", all: "Alle", photo: "Foto", photos: "Fotos",
    map: "Karte der Handstände", mapHint: "Wähle ein Bild auf der Karte", wholeMap: "Ganze Karte",
    alt: "Handstand:",
    viewer: "Fotoansicht", close: "Schliessen", previous: "Vorheriges Foto", next: "Nächstes Foto",
  },
  videos: {
    title: "Alle Sportvideos | Stefan Carlen",
    description: "Alle Videos von Stefan Carlen an einem Ort: Skaten in Städten, Skifahren, Highlining, Freitauchen, Bergsteigen in Bolivien, Calisthenics und mehr.",
    heading: ["Alle", "Videos"],
    text: "Alles, was ich bisher online gestellt habe, nach Sportart sortiert.",
    filter: "Nach Sport filtern", all: "Alle", play: "Abspielen:", privacy: "Beim Abspielen wird das Video von YouTube geladen.",
  },
  services: {
    title: "Coaching, Pumpfoil mieten, Klettersteig | Stefan Carlen",
    description: "Stefan Carlen buchen: Einzelcoaching, Videoanalyse online, Pumpfoil-Verleih, Klettersteig in Lugano sowie Fotos und Videos im Actionsport.",
    heading: ["Mein", "Angebot"],
    text: "Ich coache, filme und vermiete Pumpfoil-Material. Schreib mir, was du vorhast, und ich melde mich bei dir.",
    ask: "Kontakt aufnehmen", airbnb: "Auf Airbnb ansehen",
  },
  synergy: {
    heading: ["Sport-", "Synergie-", "Karte"],
    text: "Was man kann, nimmt man mit. Wer auf Ski eine Kante halten kann, lernt es auf Inlineskates schneller, und das Gleichgewicht von der Slackline hilft fast überall. Die Karte zeigt, welche meiner Sportarten am meisten gemeinsam haben.",
    hint: "Wähle eine Sportart und sieh, womit sie verbunden ist.",
    groups: { all: "Alle Disziplinen", winter: "Wintersport", board: "Board- & Rollsport", extreme: "Extrem / Outdoor", strength: "Kraft & Körper" },
    direct: "Ähnliche Bewegungen", universal: "Hilft überall", connects: "passt zu", open: "Seite öffnen",
  },
  contact: {
    heading: "Schreib mir", name: "Name", email: "E-Mail", subject: "Betreff", message: "Nachricht",
    namePlaceholder: "Dein Name", emailPlaceholder: "deine@email.ch", subjectPlaceholder: "Worum geht es?", messagePlaceholder: "Schreib deine Nachricht hier...",
    send: "Nachricht senden", sending: "Wird gesendet...", success: "Nachricht erfolgreich gesendet!", error: "Etwas ist schiefgelaufen. Bitte versuche es erneut.",
    thanksTitle: "Danke | RubioInsideOut", thanksText: "Deine Nachricht ist angekommen. Ich melde mich bald.", home: "Zurück zur Startseite",
  },
  whereabouts: { heading: ["Wo du", "mich findest"], text: "Zu Hause bin ich in der Schweiz, nur nicht immer am gleichen Ort.", now: "Um diese Jahreszeit", contact: "Schreib mir" },
  whatsapp: { greeting: "Hallo Stefan, ", subject: "WhatsApp", message: "Hallo Stefan, können wir auf WhatsApp schreiben? Meine Nummer: " },
  footer: { rights: "Alle Rechte vorbehalten.", legal: "Impressum", privacy: "Datenschutz" },
  notFound: { title: "Seite nicht gefunden | RubioInsideOut", heading: "Balance verloren?", text: "Diese Seite gibt es nicht oder sie wurde verschoben." },
};

const ui: Record<Locale, Shape<typeof en>> = { en, de };
export const useUi = (locale: Locale) => ui[locale];
