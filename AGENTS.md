# Working on this repository

- Read `specs/constitution.md` and the relevant part of `specs/site.md` before changing behaviour. New behaviour starts with a requirement and a failing test (`specs/README.md`).
- Run `npm run verify` before calling work done.
- Content belongs in `src/content` and `src/data`, always in English and German. German uses Swiss spelling (ss, never ß).
- Texts sound like Stefan talking: first person, short sentences, concrete facts he has confirmed. No slogans, no invented experiences, no dashes as a stylistic device.
- `src/layouts/SportPage.astro` renders every sport. Express differences in the sport's YAML file, not in a copy of the template.
- Scripts are plain TypeScript in `src/scripts` and must stay external files: the content security policy forbids inline scripts.
- Show or hide script-only controls with the `needs-js` class, so nothing shifts once scripts run.
- Never place originals in `public/`. Images go through `astro:assets`, videos through `media/clips.json`.
