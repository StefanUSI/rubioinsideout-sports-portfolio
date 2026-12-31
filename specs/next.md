# Open points and ideas

What is waiting for a decision or for material from Stefan. Move a point to [`site.md`](site.md) once it is agreed, and delete it here.

The live website is the state of 30 December 2026. **Merged since, but not deployed yet:** German page titles, the line above each heading, the introduction and links on the home page, page and place in the structured data, certificates in `/llms.txt`.

## Suggested next, no material needed

- **Next sport**: a large picture of the next sport at the end of each sport page, the desktop counterpart to swiping.
- **Numbers shown big**: 30 metres on one breath, 60 metres up on the highline, two mountains above 6000 metres.
- **Short film**, 27 seconds, cut and delivered to Stefan in portrait and landscape with its own music. Idea for the website: one small "Watch the film" button on the home page that opens it full screen with sound and loads it only then (about 4 to 6 MB; every GB costs 20 Netlify credits). It flashes quickly, so add a short warning.

## Needs something from Stefan

- **Videos filmed sideways**, 5 to 10 seconds per sport in 4K. Most masters are upright, which is why desktops have to zoom in. This would improve the site most.
- **One page per offer** for searches such as "Pumpfoil mieten Lugano": where, what is included, price, duration, who it is for, and two or three real quotes from people he has coached.
- **Video pages** with structured data need upload date and length of each YouTube video. The player stays behind a click (MEDIA-4), even though Google would prefer it otherwise.
- **Titles of the three pumpfoiling videos** in `src/data/videos.ts`, which are identical.
- **WhatsApp number**, if the button should open a chat (`whatsapp` in `src/data/site.ts`).
- **An email address on his own domain** for the legal notice. Needs a mail provider.
- **Places of handstand photos** that are not in `src/data/spots.ts`. They stand in the middle of their country on the map.
- **A photo of him juggling**. The flowarts picture is a small photo rebuilt in high resolution, with violet balls and an extended sky.
- **A clip for calisthenics and one for flowarts**, the only sports without a hero video.

## Search engines

- 31 December 2026: the new sitemap was submitted in Google Search Console and read with 38 pages; the old one was removed. Indexing was requested for `/`, `/services`, `/pumpfoiling`, `/viaferrata`, `/handstands`, `/skiing`, `/inlineskating`, `/de`, `/de/services`, `/de/pumpfoiling` and `/de/viaferrata`.
- Before that Google knew 6 pages of the old site: 2 clicks and 29 impressions in three months.
- Nothing has to be resubmitted when pages change: the sitemap is rebuilt with every build.
- No Google Analytics: it would need a cookie banner. Search Console is enough.

## To confirm

- The snowboard certificate: SSBS Level 2 seems to be the "Candidate" stage, below the instructor diploma. The page therefore says "instructor certificate".
- Whether guiding on the via ferrata and paid ski or snowboard lessons need a permit from the canton. Do not advertise them more until that is clear.
- The level of the ski certificates. None is stated.
- That the summer photo in "Where to find me" was taken above Lugano.
- That the first highline was in 2024 and about 60 metres high.
