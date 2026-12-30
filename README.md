# rubioinsideout.ch

Sports portfolio of Stefan Carlen in English and German. A static [Astro](https://astro.build) site: plain HTML, a few kilobytes of script, hosted on Netlify.

## Work on it

Requires Node 22.23.4 or newer.

```bash
npm install
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Local site with live reload on port 4321 |
| `npm run build` | Production build in `dist/`. The first one encodes more than 1,000 images and takes a few minutes, later ones a few seconds |
| `npm run preview` | Serves `dist/` with the real Netlify headers and redirects |
| `npm run verify` | Everything CI checks: spec coverage, types, build, tests |
| `npm run media:video` | Encodes hero clips from their masters (needs ffmpeg) |

Changes follow the spec: see [`specs/README.md`](specs/README.md).

## Change content

| What | Where |
| --- | --- |
| A sport: texts, colours, skills, effect | `src/content/sports/<sport>.yaml` |
| A new sport | Add a YAML file and `src/assets/sports/<sport>/card.jpg`. Page, navigation, home card and sitemap follow |
| Handstand photos | Drop files into `src/assets/handstands/<year>-<place>/`. New countries go into `src/data/places.ts`, names of exact places into `src/data/spots.ts` |
| WhatsApp | Put the number into `whatsapp` in `src/data/site.ts`; until then the buttons lead to the contact form |
| YouTube videos | `src/data/videos.ts` (`featured: true` puts one on the home page) |
| Hero clips | Master in `media/video/`, entry in `media/clips.json`, `python scripts/track-athlete.py <clip>` to keep the athlete in frame, `npm run media:video`, then list the clip under `clips` in the sport's YAML file |
| Services, timeline, synergy map | `src/data/` |
| Interface text, legal texts | `src/data/ui.ts`, `src/data/legal.ts` |

Both languages are required: a missing translation or a misspelt field stops the build with a message naming the file.

## Layout

```
specs/          what the site must do, and the rules it is built by
src/content/    sports, one file each
src/data/       interface text and structured data
src/layouts/    document shell, sport page, legal page
src/components/ building blocks
src/scripts/    progressive enhancements, one per component
src/assets/     sources for the image and video pipeline
media/          original videos and photos, never deployed
tests/          one or more tests per requirement in specs/site.md
```

## Hosting

The Netlify project `rubioinsideout` serves https://www.rubioinsideout.ch. It runs `npm run build` and publishes `dist/` (`netlify.toml`). As long as the project is not linked to this repository, merging does not publish: upload a deploy, or link the repository under Project configuration > Continuous deployment. Security headers and redirects are in `public/_headers` and `public/_redirects`. The contact form uses Netlify Forms.

Before each build, `scripts/fetch-thumbnails.mjs` downloads missing YouTube thumbnails so that visitors never contact YouTube before pressing play. If that fails, the sport's own photo is shown.
