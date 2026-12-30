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
  /**
   * WhatsApp number with country code, digits only, e.g. "41791234567". While it is empty, the button
   * asks for the visitor's number through the contact form instead, so nobody can spam this one.
   */
  whatsapp: "",
  /** Split so the address never appears whole in the HTML (see LegalPage). */
  email: { user: "carlenstefan", domain: "hotmail.com" },
} as const;
