import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";

/** A self-hosted font: no request to Google, metric-matched fallback included. */
const font = (name, cssVariable, file, weight, fallbacks) => ({
  provider: fontProviders.local(),
  name,
  cssVariable,
  fallbacks,
  options: { variants: [{ weight, style: "normal", src: [`./node_modules/${file}`] }] },
});

export default defineConfig({
  site: "https://www.rubioinsideout.ch",
  trailingSlash: "never",
  // /skiing is written as skiing.html, which keeps the addresses of the previous site.
  build: { format: "file" },
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  integrations: [
    sitemap({
      i18n: { defaultLocale: "en", locales: { en: "en", de: "de" } },
      filter: (page) => !/\/(thanks|404)$/.test(page),
    }),
  ],
  fonts: [
    font("Anton", "--font-anton", "@fontsource/anton/files/anton-latin-400-normal.woff2", "400", ["Impact", "sans-serif"]),
    font("Inter", "--font-inter", "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2", "100 900", ["system-ui", "sans-serif"]),
    font("JetBrains Mono", "--font-jetbrains", "@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2", "100 800", ["ui-monospace", "monospace"]),
  ],
  vite: {
    plugins: [tailwindcss()],
    // Never inline scripts: the content security policy only allows files.
    build: { assetsInlineLimit: 0 },
  },
});
