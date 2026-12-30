/** Brand facts. Everything that names the site, its author or its channels. */
export const site = {
  url: "https://www.rubioinsideout.ch",
  brand: "RubioInsideOut",
  author: "Stefan Carlen",
  jobTitle: "Multi-sport athlete & content creator",
  social: {
    youtube: "https://www.youtube.com/@schtefel",
    instagram: "https://www.instagram.com/rubioinsideout/",
    instagramHandstands: "https://www.instagram.com/rubioupsidedown/",
  },
  /** Split so the address never appears whole in the HTML (see LegalPage). */
  email: { user: "carlenstefan", domain: "hotmail.com" },
} as const;
