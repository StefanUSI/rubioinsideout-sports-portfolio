# Constitution

Rules every change must respect. If a feature cannot be built within them, change the rule here first, on purpose.

1. **Static HTML first.** Pages are complete without JavaScript. Scripts only enhance, and no UI framework runtime is shipped.
2. **One source per fact.** A sport is one YAML file, interface text lives in `src/data/ui.ts`, brand facts in `src/data/site.ts`, design tokens in `src/styles/global.css`.
3. **Both languages or neither.** Content schemas require English and German. A missing translation fails the build.
4. **Budgets are tests.** Limits in `site.md` (PERF) are enforced in CI, not aspired to.
5. **Privacy by default.** No cookies, no third-party request before the visitor asks for one, no photo metadata in published files.
6. **Accessible to WCAG 2.2 AA.** Motion can be stopped, everything works by keyboard. One deliberate exception: phones keep moving when they ask for reduced motion (MEDIA-2).
7. **Masters are never deployed.** Originals live in `media/` and `src/assets/`; visitors only receive encoded derivatives.
8. **Prefer deletion.** Every dependency and every line has to justify itself.
