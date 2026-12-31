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

Changes follow the spec: see [`specs/README.md`](specs/README.md). Rules for working here, including **no deploy without Stefan's word**, are in [`AGENTS.md`](AGENTS.md); open points and ideas in [`specs/next.md`](specs/next.md).

## Change content

| What | Where |
| --- | --- |
| A sport: texts, colours, skills, effect | `src/content/sports/<sport>.yaml` |
| Headings of a sport | `wordmark` (page title in two colours, per language) and `topic` (what and where, in words people search for) in its YAML file |
| Links inside texts | `[words](sport)` in a story, the intro or the about text |
| A new sport | Add a YAML file and `src/assets/sports/<sport>/card.jpg`. Page, navigation, home card and sitemap follow |
| Handstand photos | Drop files into `src/assets/handstands/<year>-<place>/`. New countries go into `src/data/places.ts`, names of exact places into `src/data/spots.ts`. The map places photos by these coordinates |
| WhatsApp | Put the number into `whatsapp` in `src/data/site.ts`; until then the buttons lead to the contact form |
| YouTube videos | `src/data/videos.ts` (`featured: true` puts one on the home page) |
| Hero clips | Master in `media/video/`, entry in `media/clips.json`, `python scripts/track-athlete.py <clip>` to keep the athlete in frame, `npm run media:video -- <clip>` (`--wide` or `--tall` for one version only), then list the clip under `clips` in the sport's YAML file. The place shown with it is in `src/utils/clips.ts`. A sport without a clip uses the photo under `hero` |
| Certificates | `certificate` in the sport's YAML file, and `hasCredential` in `src/utils/structured-data.ts` for search engines |
| Where to find me | `src/data/whereabouts.ts`, including the months in which a place is marked |
| Edited photos | Untouched originals of straightened, cropped or rebuilt pictures are in `media/photos/originals/` |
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

The Netlify project `rubioinsideout` serves https://www.rubioinsideout.ch. It runs `npm run build` and publishes `dist/` (`netlify.toml`).

**Deploy only when Stefan says so.** Each successful production deploy costs 15 credits of a monthly allowance; when it is used up, Netlify pauses the website until the next month. The project is deliberately not linked to this repository, so merging does not publish.

To deploy, once he has said so:

1. Merge to `main` with CI green, so that the website and the repository stay identical.
2. Export the commit without what the build does not need: `git archive HEAD | tar -x -C <empty folder> --exclude=media --exclude=tests --exclude=.github --exclude=specs`.
3. Ask the Netlify connector for `deploy-site` and run the command it returns inside that folder, with `--no-wait`. The command contains a short-lived key: never commit it. In a Claude cloud session it also needs `NODE_USE_ENV_PROXY=1` and `NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt`, and the environment has to allow `mcp.netlify.com`.
4. Check the live pages on a phone and a desktop size, including a hero video.

If a deploy turns out broken, publish the previous one again under Deploys in Netlify, which costs nothing.

Security headers and redirects are in `public/_headers` and `public/_redirects`. The contact form uses Netlify Forms.

Before each build, `scripts/fetch-thumbnails.mjs` downloads missing YouTube thumbnails so that visitors never contact YouTube before pressing play. If that fails, the sport's own photo is shown.
