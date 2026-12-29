import type { Localized } from "../utils/i18n";

export interface LegalSection { title: string; text: string }
interface LegalDoc { title: string; description: string; heading: string; sections: LegalSection[] }

/** Legal texts. They describe what the site actually does: keep them in step with it. */
export const legalTexts: Localized<{ legal: LegalDoc & { responsible: string; address: string; email: string }; privacy: LegalDoc }> = {
  "en": {
    "legal": {
      "title": "Legal Notice | rubioinsideout",
      "description": "Impressum and legal information for rubioinsideout.ch, run by Stefan Carlen, Niederrohrdorf, Switzerland.",
      "heading": "Legal Notice (Impressum)",
      "responsible": "Responsible Person",
      "address": "Niederrohrdorf, Switzerland",
      "email": "Email",
      "sections": [
        {
          "title": "Disclaimer",
          "text": "The content of this website has been prepared with the utmost care. However, no guarantee can be given for the accuracy, completeness, or timeliness of the content. As a service provider, I am responsible for my own content on these pages in accordance with general laws. However, I am not obligated to monitor transmitted or stored third-party information, or to investigate circumstances that indicate illegal activity. Obligations to remove or block the use of information under general law remain unaffected."
        },
        {
          "title": "External Links",
          "text": "This website contains links to third-party websites over whose content I have no control. I therefore cannot accept any liability for this external content. The respective provider or operator of the pages is always responsible for the content of the linked pages. The linked pages were checked for possible legal violations at the time of linking. Illegal content was not recognizable at the time of linking."
        },
        {
          "title": "Copyright",
          "text": "The content and works created by the site operator on these pages are subject to Swiss copyright law. Reproduction, editing, distribution, and any kind of use beyond the limits of copyright law require the written consent of the respective author or creator."
        }
      ]
    },
    "privacy": {
      "title": "Privacy Policy | rubioinsideout",
      "description": "Privacy policy for rubioinsideout.ch: no cookies, no tracking, nDSG and GDPR compliant.",
      "heading": "Privacy Policy",
      "sections": [
        {
          "title": "Overview",
          "text": "Protecting your personal data is important to me. This privacy policy explains what information is collected when you visit this website and how it is used. This website is operated in compliance with the Swiss Federal Act on Data Protection (nDSG) and, where applicable, the EU General Data Protection Regulation (GDPR)."
        },
        {
          "title": "No Tracking Cookies",
          "text": "This website does not use tracking cookies, marketing cookies, or any third-party advertising scripts. No cookie consent banner is required because no cookies are set that require your consent. Your browsing experience remains uninterrupted and private."
        },
        {
          "title": "Functional Storage",
          "text": "This website stores nothing in your browser: no cookies and no local storage. The language is part of the page address (German pages start with /de)."
        },
        {
          "title": "Analytics",
          "text": "This website uses cookieless, privacy-focused analytics that do not track individual users, do not use cookies, and do not collect personal data. Aggregated, anonymized usage statistics (such as page views and referrer information) may be collected to improve the website. No data is shared with third parties for advertising purposes."
        },
        {
          "title": "Web Fonts",
          "text": "All fonts are served from this website itself. No connection to Google Fonts or any other font service is made."
        },
        {
          "title": "YouTube Videos",
          "text": "Videos are embedded from YouTube in privacy-enhanced mode (youtube-nocookie.com). A connection to YouTube is made only when you press play. YouTube then receives your IP address and may process further data under Google's privacy policy: https://policies.google.com/privacy."
        },
        {
          "title": "Contact Form",
          "text": "When you send the contact form, your name, email address, subject and message are transmitted to and stored by Netlify, which hosts this website, so that I can answer you. The data is not used for any other purpose."
        },
        {
          "title": "Hosting",
          "text": "This website is hosted by Netlify, Inc. When you visit this site, Netlify may process technical data such as your IP address, browser type, and access times in server logs. This processing is necessary for delivering the website and is covered by Netlify's privacy policy: https://www.netlify.com/privacy."
        },
        {
          "title": "Your Rights",
          "text": "Under the Swiss nDSG and, where applicable, the GDPR, you have the right to request information about your stored personal data, its origin, recipients, and the purpose of processing. You also have the right to request correction or deletion of this data. For any privacy-related inquiries, please contact me at the email address provided in the Legal Notice."
        },
        {
          "title": "Changes to This Policy",
          "text": "This privacy policy may be updated from time to time to reflect changes in legal requirements or website functionality. The current version is always available on this page."
        }
      ]
    }
  },
  "de": {
    "legal": {
      "title": "Impressum | rubioinsideout",
      "description": "Impressum und rechtliche Angaben zu rubioinsideout.ch, betrieben von Stefan Carlen, Niederrohrdorf, Schweiz.",
      "heading": "Impressum",
      "responsible": "Verantwortliche Person",
      "address": "Niederrohrdorf, Schweiz",
      "email": "E-Mail",
      "sections": [
        {
          "title": "Haftungsausschluss",
          "text": "Die Inhalte dieser Website wurden mit grösster Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte kann jedoch keine Gewähr übernommen werden. Als Diensteanbieter bin ich für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Ich bin jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt."
        },
        {
          "title": "Externe Links",
          "text": "Diese Website enthält Links zu externen Websites Dritter, auf deren Inhalte ich keinen Einfluss habe. Deshalb kann ich für diese fremden Inhalte keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstösse überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar."
        },
        {
          "title": "Urheberrecht",
          "text": "Die durch den Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem schweizerischen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung ausserhalb der Grenzen des Urheberrechts bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers."
        }
      ]
    },
    "privacy": {
      "title": "Datenschutzerklärung | rubioinsideout",
      "description": "Datenschutzerklärung von rubioinsideout.ch: keine Cookies, kein Tracking, gemäss nDSG und DSGVO.",
      "heading": "Datenschutzerklärung",
      "sections": [
        {
          "title": "Übersicht",
          "text": "Der Schutz Ihrer personenbezogenen Daten ist mir wichtig. Diese Datenschutzerklärung informiert darüber, welche Daten beim Besuch dieser Website erhoben werden und wie sie verwendet werden. Diese Website wird in Übereinstimmung mit dem Schweizer Bundesgesetz über den Datenschutz (nDSG) und, soweit anwendbar, der EU-Datenschutz-Grundverordnung (DSGVO) betrieben."
        },
        {
          "title": "Keine Tracking-Cookies",
          "text": "Diese Website verwendet keine Tracking-Cookies, Marketing-Cookies oder Werbeskripte von Drittanbietern. Ein Cookie-Banner ist nicht erforderlich, da keine Cookies gesetzt werden, die Ihrer Zustimmung bedürfen. Ihr Surferlebnis bleibt ungestört und privat."
        },
        {
          "title": "Funktionale Speicherung",
          "text": "Diese Website speichert nichts in Ihrem Browser: weder Cookies noch Daten im localStorage. Die Sprache ist Teil der Seitenadresse (deutsche Seiten beginnen mit /de)."
        },
        {
          "title": "Analyse",
          "text": "Diese Website verwendet cookielose, datenschutzfreundliche Analyse, die keine einzelnen Nutzer verfolgt, keine Cookies verwendet und keine personenbezogenen Daten erhebt. Aggregierte, anonymisierte Nutzungsstatistiken (wie Seitenaufrufe und Referrer-Informationen) können zur Verbesserung der Website erhoben werden. Keine Daten werden zu Werbezwecken an Dritte weitergegeben."
        },
        {
          "title": "Webfonts",
          "text": "Alle Schriften werden von dieser Website selbst ausgeliefert. Es wird keine Verbindung zu Google Fonts oder einem anderen Schriftendienst hergestellt."
        },
        {
          "title": "YouTube-Videos",
          "text": "Videos werden von YouTube im erweiterten Datenschutzmodus eingebunden (youtube-nocookie.com). Eine Verbindung zu YouTube wird erst hergestellt, wenn Sie auf Abspielen klicken. YouTube erhält dann Ihre IP-Adresse und kann weitere Daten gemäss der Datenschutzerklärung von Google verarbeiten: https://policies.google.com/privacy."
        },
        {
          "title": "Kontaktformular",
          "text": "Wenn Sie das Kontaktformular absenden, werden Name, E-Mail-Adresse, Betreff und Nachricht an Netlify, den Hoster dieser Website, übermittelt und dort gespeichert, damit ich Ihnen antworten kann. Die Daten werden zu keinem anderen Zweck verwendet."
        },
        {
          "title": "Hosting",
          "text": "Diese Website wird von Netlify, Inc. gehostet. Beim Besuch dieser Seite kann Netlify technische Daten wie Ihre IP-Adresse, Browsertyp und Zugriffszeiten in Server-Logs verarbeiten. Diese Verarbeitung ist für die Bereitstellung der Website erforderlich und wird durch die Datenschutzrichtlinie von Netlify abgedeckt: https://www.netlify.com/privacy."
        },
        {
          "title": "Ihre Rechte",
          "text": "Nach dem Schweizer nDSG und, soweit anwendbar, der DSGVO haben Sie das Recht, Auskunft über Ihre gespeicherten personenbezogenen Daten, deren Herkunft, Empfänger und den Zweck der Datenverarbeitung zu verlangen. Sie haben zudem das Recht auf Berichtigung oder Löschung dieser Daten. Für datenschutzbezogene Anfragen kontaktieren Sie mich bitte über die im Impressum angegebene E-Mail-Adresse."
        },
        {
          "title": "Änderungen dieser Richtlinie",
          "text": "Diese Datenschutzerklärung kann von Zeit zu Zeit aktualisiert werden, um Änderungen der rechtlichen Anforderungen oder der Website-Funktionalität widerzuspiegeln. Die aktuelle Version ist stets auf dieser Seite verfügbar."
        }
      ]
    }
  }
};
