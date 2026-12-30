# Working on this repository

## Hard rule: no deploy without Stefan's word

**Never deploy to Netlify unless Stefan has explicitly said so in the current conversation.** No exception for bug fixes, finished work, merged pull requests or a deploy he approved earlier: each approval counts for one deploy.

- Every deploy uses up part of a limited monthly allowance. When it is gone, Netlify takes the whole website offline until the next month.
- Collect his wishes, build them, show him screenshots in the conversation, then ask whether to publish. Publish everything in one deploy.
- Never link the Netlify project to this repository or switch on automatic deploys: every merge would then use up allowance.
- Committing, pushing and merging do not deploy. How to deploy, once he says so: "Hosting" in `README.md`.

## Rules

- Read `specs/constitution.md` and the relevant part of `specs/site.md` before changing behaviour. New behaviour starts with a requirement and a failing test (`specs/README.md`).
- Run `npm run verify` before calling work done. Run the steps one after another and stop at the first failure: tests run against `dist/`, so after a failed build they silently test the previous version.
- Look at the result as well, on a phone, a normal desktop and a wide, low one (1920 x 700).
- Keep the documentation current in the same pull request: `README.md`, `specs/site.md`, `specs/next.md` and this file.
- Content belongs in `src/content` and `src/data`, always in English and German. German uses Swiss spelling (ss, never ß).
- Texts sound like Stefan talking: first person, short sentences, concrete facts he has confirmed. No slogans, no invented experiences or quotes, no dashes as a stylistic device.
- `src/layouts/SportPage.astro` renders every sport. Express differences in the sport's YAML file, not in a copy of the template.
- Scripts are plain TypeScript in `src/scripts` and must stay external files: the content security policy forbids inline scripts.
- Show or hide script-only controls with the `needs-js` class, so nothing shifts once scripts run.
- Never place originals in `public/`. Images go through `astro:assets`, videos through `media/clips.json`.
- This repository is public. No phone number, credentials or account details in it, and no footage in which other people are the subject.

## Git

- Use one working branch, `claude/premium`, started from the latest `main` each time, and merge it by pull request once CI is green. Do not pile up branches.
- Claude's cloud sessions can push and merge, but not delete branches or force-push. Stefan deletes branches on GitHub.
- CI sometimes hangs while downloading its browsers. Cancel and rerun it instead of waiting.

## What Stefan has decided

He does not want manual steps where they can be avoided, and answers in plain language without jargon. Decisions already made, not to be reopened unasked:

- Phones and desktops share one look and feel, each with a layout made for it.
- No visible play, next or previous buttons on hero videos, and no grey overlay on phones.
- Snow, bubbles, waves, the photo banner and videos also move on phones that ask for reduced motion: his own phone does, most likely to save battery.
- Hero videos fill the full width on desktops. He turned down blurred sides and a video on one side only; heroes are taller than the screen instead.
- The brand is written RubioInsideOut, not in capitals.
- His WhatsApp number is not published. The button leads to the contact form for now.
- Place names on photos are fine, they show where he has travelled.
