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
  motion: { pause: "Pause motion", play: "Resume motion", next: "Next clip" },
  home: {
    title: "rubioinsideout | Adventure sports portfolio",
    description: "Stefan Carlen's action-sports portfolio spanning skiing, highlining, freediving, skating, handstands, and flow arts.",
    disciplines: ["The", "Disciplines"],
    disciplinesText: "Mastering balance across multiple terrains. Each sport brings a unique perspective on movement and flow.",
    captures: ["Latest", "Captures"],
    capturesText: "Check out the latest highlights from my YouTube channel.",
    allVideos: "All videos",
    aboutHeading: "About Me",
    about: [
      "I'm Stefan Carlen, a multi-sport athlete and content creator dedicated to capturing the raw energy of action sports. Whether it's the precision of a kickflip, the flow of a powder turn, or the focus of a highline, I believe in pushing boundaries and sharing the experience.",
      "My YouTube channel is where I document these adventures, sharing tutorials, highlights, and the behind-the-scenes reality of mastering these disciplines.",
    ],
    portraitAlt: "Stefan Carlen standing at a lake shore",
    timelineHeading: "The Journey",
  },
  sport: {
    artOf: "The art of", skills: "What it takes", gear: "Essential Gear", videos: "Videos", returnTo: "Return to", certified: "Certified",
    skill: { strength: "Strength", endurance: "Endurance", technique: "Technique", mentalGame: "Mental Game" },
    outOfFive: "out of 5",
    map: { heading: ["Global", "Sessions"], text: "Cities reclaimed on eight wheels" },
  },
  handstands: {
    name: "Handstands",
    title: "Handstands | rubioinsideout",
    description: "Handstand training and photo stories from around the world that blend balance, expression, and movement artistry.",
    card: "The peak of balance. Seeing the world from an inverted perspective.",
    tagline: "A collection of inverted perspectives.",
    intro: "I love pushing my handstand practice into unconventional, beautiful landscapes. The challenge of finding stability on new terrain is what makes every moment both humbling and exhilarating.",
    byRegion: "Filter by world area", byCountry: "Filter by country", all: "All", photos: "photos",
    alt: "Handstand in", upTo: "up to",
    viewer: "Photo viewer", close: "Close", previous: "Previous photo", next: "Next photo",
  },
  videos: {
    title: "Videos | rubioinsideout",
    description: "Every rubioinsideout video in one place: skating, skiing, highlining, freediving, mountaineering, calisthenics and more.",
    heading: ["Video", "Library"],
    text: "Tutorials, highlights and adventures from all disciplines.",
    filter: "Filter by sport", all: "All", play: "Play", privacy: "Playing a video loads it from YouTube.",
  },
  services: {
    title: "Services | rubioinsideout coaching & media",
    description: "Personalized coaching, creative direction, and media production for adventure athletes and movement creators.",
    heading: ["Boost", "Your", "Journey"],
    text: "Whether you are looking to push your own limits, capture incredible action footage, or partner on an exciting project, I offer a range of professional services.",
    ask: "Get in touch", airbnb: "View on Airbnb",
  },
  synergy: {
    heading: ["Sports", "Synergy", "Map"],
    text: "True mastery in one discipline often unlocks hidden potential in another. By identifying the interconnected balance mechanics, muscle memory responses, and mental frameworks shared across the physical world, we can accelerate our learning curves and push athletic boundaries.",
    hint: "Select a sport to see what it connects to.",
    groups: { all: "All Disciplines", winter: "Winter Sports", board: "Board / Wheel Sports", extreme: "Extreme / Outdoor", strength: "Strength & Body" },
    direct: "Shared movement", universal: "Universal foundation", connects: "connects to", open: "Open page",
  },
  contact: {
    heading: "Get in Touch", name: "Name", email: "Email", subject: "Subject", message: "Message",
    namePlaceholder: "Your name", emailPlaceholder: "your@email.com", subjectPlaceholder: "What's this about?", messagePlaceholder: "Type your message here...",
    send: "Send Message", sending: "Sending...", success: "Message sent successfully!", error: "Something went wrong. Please try again.",
    thanksTitle: "Thank you | rubioinsideout", thanksText: "Your message has arrived. I'll get back to you soon.", home: "Back to the home page",
  },
  footer: { rights: "All Rights Reserved.", legal: "Legal Notice", privacy: "Privacy Policy" },
  notFound: { title: "Page not found | rubioinsideout", heading: "Lost your balance?", text: "This page does not exist or has moved." },
};

type Shape<T> = { [K in keyof T]: T[K] extends string ? string : T[K] extends string[] ? string[] : Shape<T[K]> };

const de: Shape<typeof en> = {
  skipToContent: "Zum Inhalt springen",
  nav: {
    label: "Hauptnavigation", handstands: "Handstände & Reisen", videos: "Videos", about: "Über mich", services: "Angebot",
    sports: "Sportarten", openMenu: "Menü öffnen", closeMenu: "Menü schliessen", language: "Sprache", youtube: "YouTube-Kanal", instagram: "Instagram-Profil",
  },
  motion: { pause: "Bewegung anhalten", play: "Bewegung fortsetzen", next: "Nächster Clip" },
  home: {
    title: "rubioinsideout | Abenteuersport-Portfolio",
    description: "Das Sportportfolio von Stefan Carlen: Skifahren, Highlining, Freitauchen, Skating, Handstände und Flowarts.",
    disciplines: ["Die", "Disziplinen"],
    disciplinesText: "Gleichgewicht in jedem Gelände. Jeder Sport eröffnet eine eigene Perspektive auf Bewegung und Flow.",
    captures: ["Neueste", "Aufnahmen"],
    capturesText: "Die neuesten Highlights von meinem YouTube-Kanal.",
    allVideos: "Alle Videos",
    aboutHeading: "Über mich",
    about: [
      "Ich bin Stefan Carlen, Multisportler und Content Creator, und halte die rohe Energie des Actionsports fest. Ob die Präzision eines Kickflips, der Fluss eines Powder-Turns oder der Fokus auf der Highline: Ich will Grenzen verschieben und das Erlebnis teilen.",
      "Auf meinem YouTube-Kanal dokumentiere ich diese Abenteuer mit Tutorials, Highlights und ehrlichen Einblicken in den Weg, diese Disziplinen zu meistern.",
    ],
    portraitAlt: "Stefan Carlen am Ufer eines Sees",
    timelineHeading: "Der Weg",
  },
  sport: {
    artOf: "Die Kunst", skills: "Was es braucht", gear: "Wesentliche Ausrüstung", videos: "Videos", returnTo: "Zurück:", certified: "Zertifiziert",
    skill: { strength: "Kraft", endurance: "Ausdauer", technique: "Technik", mentalGame: "Mentale Stärke" },
    outOfFive: "von 5",
    map: { heading: ["Globale", "Sessions"], text: "Städte auf acht Rollen zurückerobert" },
  },
  handstands: {
    name: "Handstände",
    title: "Handstände | rubioinsideout",
    description: "Handstandtraining und Fotogeschichten aus aller Welt: Balance, Ausdruck und Bewegungskunst.",
    card: "Der Gipfel der Balance. Die Welt aus umgekehrter Perspektive sehen.",
    tagline: "Eine Sammlung umgekehrter Perspektiven.",
    intro: "Ich liebe es, meine Handstände in ungewöhnliche, schöne Landschaften zu tragen. Auf neuem Terrain Stabilität zu finden, macht jeden Moment zugleich demütig und aufregend.",
    byRegion: "Nach Weltregion filtern", byCountry: "Nach Land filtern", all: "Alle", photos: "Fotos",
    alt: "Handstand in", upTo: "bis",
    viewer: "Fotoansicht", close: "Schliessen", previous: "Vorheriges Foto", next: "Nächstes Foto",
  },
  videos: {
    title: "Videos | rubioinsideout",
    description: "Alle Videos von rubioinsideout an einem Ort: Skating, Skifahren, Highlining, Freitauchen, Bergsteigen und mehr.",
    heading: ["Video-", "Bibliothek"],
    text: "Tutorials, Highlights und Abenteuer aus allen Disziplinen.",
    filter: "Nach Sport filtern", all: "Alle", play: "Abspielen:", privacy: "Beim Abspielen wird das Video von YouTube geladen.",
  },
  services: {
    title: "Angebot | rubioinsideout Coaching & Media",
    description: "Persönliches Coaching, Videoanalyse, Foto- und Videoproduktion rund um Actionsport und Bewegung.",
    heading: ["Starte", "deine", "Reise"],
    text: "Ob du deine eigenen Grenzen verschieben, spektakuläre Actionaufnahmen festhalten oder an einem spannenden Projekt zusammenarbeiten möchtest: Ich biete dir passende professionelle Dienstleistungen.",
    ask: "Kontakt aufnehmen", airbnb: "Auf Airbnb ansehen",
  },
  synergy: {
    heading: ["Sport-", "Synergie-", "Karte"],
    text: "Wer eine Disziplin wirklich beherrscht, entdeckt oft verborgenes Potenzial in einer anderen. Gemeinsame Balancemechanik, Bewegungsgedächtnis und mentale Muster verkürzen die Lernkurve und verschieben sportliche Grenzen.",
    hint: "Wähle eine Sportart und sieh, womit sie verbunden ist.",
    groups: { all: "Alle Disziplinen", winter: "Wintersport", board: "Board- & Rollsport", extreme: "Extrem / Outdoor", strength: "Kraft & Körper" },
    direct: "Verwandte Bewegung", universal: "Universelle Grundlage", connects: "ist verbunden mit", open: "Seite öffnen",
  },
  contact: {
    heading: "Schreib mir", name: "Name", email: "E-Mail", subject: "Betreff", message: "Nachricht",
    namePlaceholder: "Dein Name", emailPlaceholder: "deine@email.ch", subjectPlaceholder: "Worum geht es?", messagePlaceholder: "Schreib deine Nachricht hier...",
    send: "Nachricht senden", sending: "Wird gesendet...", success: "Nachricht erfolgreich gesendet!", error: "Etwas ist schiefgelaufen. Bitte versuche es erneut.",
    thanksTitle: "Danke | rubioinsideout", thanksText: "Deine Nachricht ist angekommen. Ich melde mich bald.", home: "Zurück zur Startseite",
  },
  footer: { rights: "Alle Rechte vorbehalten.", legal: "Impressum", privacy: "Datenschutz" },
  notFound: { title: "Seite nicht gefunden | rubioinsideout", heading: "Balance verloren?", text: "Diese Seite gibt es nicht oder sie wurde verschoben." },
};

const ui: Record<Locale, Shape<typeof en>> = { en, de };
export const useUi = (locale: Locale) => ui[locale];
