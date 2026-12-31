# Site specification

rubioinsideout.ch presents Stefan Carlen's sports, videos, handstand travel photos and services in English and German, and lets people get in touch.

## CONTENT

- **CONTENT-1** Every sport in `src/content/sports` has a page with its title, story, skill levels, gear, related sports, a matching offer where there is one, and a link to all sports.
- **CONTENT-2** The home page links to every discipline, including handstands.
- **CONTENT-5** Sports that cover several disciplines name them on their card on every screen, e.g. "Juggling, Poi, Rope Jumping".
- **CONTENT-6** Freediving, skiing and snowboarding name the certificate and who issued it.
- **CONTENT-7** The home page says where to find Stefan: Saas-Fee in winter, Lugano in summer, Baden and Zurich in between, or travelling with his inline skates. The place that fits the current month is marked.
- **CONTENT-3** The timeline is readable at any scroll position; no entry is hidden until it reaches a certain spot.
- **CONTENT-4** The video library lists every catalogued video and can be filtered by sport.

## NAV

- **NAV-1** Every page offers the same navigation: handstands, videos, about, services, all sports and the language switch.
- **NAV-2** On phones the navigation opens as a menu, works without JavaScript and closes with Escape.
- **NAV-3** An unknown address answers with status 404 and a helpful page, not with the home page.
- **NAV-4** Addresses of the previous site keep working through permanent redirects.
- **NAV-5** On touch screens, swiping left on a sport leads to the next one, swiping right to the one before, in the order of the home page and in a circle. Rows that scroll sideways, vertical scrolling, pinching and the edge of the screen (the phone's own back gesture) are left alone. The menu offers the same pages without a gesture.
- **NAV-6** The picture of a sport grows out of the card it was chosen on into the hero of its page, also from the related sports. Browsers without view transitions simply open the page.

## I18N

- **I18N-1** English lives at `/…`, German at `/de/…`. Each page declares its language and links to its counterpart, in the page and via `hreflang`.
- **I18N-2** German pages contain no leftover English interface text, and no page shows a raw translation key.

## MEDIA

- **MEDIA-1** The home hero plays its clips in random order. Tapping or clicking its right half plays another one, its left half goes back to the one before. There are no visible buttons.
- **MEDIA-2** On phones snow, bubbles, waves, hero videos and the photo banner always move, because many phones report "reduced motion" merely to save battery. On computers that preference switches off the decorative effects and fades; hero videos and the slow banner keep running.
- **MEDIA-3** A control for keyboard and screen reader users pauses all motion on the page. It is invisible until it has focus.
- **MEDIA-4** YouTube is contacted only after the visitor presses play, and one press is enough on phones too.
- **MEDIA-5** Published images carry no EXIF data such as GPS coordinates.
- **MEDIA-7** Where a phone refuses autoplay, the first touch starts the video, and everything else keeps moving meanwhile. Taps never interrupt a clip that is still loading.
- **MEDIA-8** Every sport with footage, and handstands, plays it in the hero for as long as the page is open. The title stands below the picture on phones and at the lower edge of the screen on desktops.
- **MEDIA-9** Holding a finger or the mouse button on a hero freezes its video and effects at that moment; letting go continues them. Only a short tap or click changes the clip.
- **MEDIA-10** The photo banner on the home page can be dragged and flicked in both directions with the mouse or a finger. Dragging does not open a sport; a plain click does.
- **MEDIA-6** With a mouse the home hero is black and white and turns to colour on hover. On touch screens nothing is greyed out: videos, photos and thumbnails show in plain colour.

## GALLERY

- **GALLERY-1** Handstand photos can be filtered by region and country, and the map highlights the selection.
- **GALLERY-2** A photo opens in a viewer that works by keyboard (arrows, Escape) and returns focus when closed.
- **GALLERY-3** Photos whose place is known are captioned with it, e.g. "Machu Picchu, Peru, 2023", and one of each such place opens the gallery.
- **GALLERY-4** The world map carries the photos as round pictures with a count. Choosing one flies closer until the places stand apart; a single place opens its photos in the viewer. The filters move the map too, and one button leads back to the whole map.

## SYNERGY

- **SYNERGY-1** Selecting a sport in the synergy map names the sports it connects to and links to them.

## CONTACT

- **CONTACT-1** The contact form has labelled fields, is recognised by Netlify Forms, and confirms success or reports failure without losing the text.
- **CONTACT-2** While no WhatsApp number is set in `src/data/site.ts`, the WhatsApp buttons lead to the contact form, filled in to ask for a chat, and no number appears anywhere.

## SEO

- **SEO-1** Each page has a unique title (60 characters or fewer), a unique description (155 or fewer), a canonical address and a share image that exists.
- **SEO-2** Structured data is valid JSON that names the person, the website and the page, and the sitemap lists every indexable page in both languages.
- **SEO-4** The main heading of a sport is its name in the language of the page, with a real space between two words, and the heading below says in searchable words what the page is about and where. The home page says near the top who Stefan is, what he does and what can be booked.
- **SEO-5** Texts link to other sports where they mention them, and offers in the structured data name their page and place.
- **SEO-3** AI assistants can read the site: crawlers are allowed, all content is in the HTML without scripts, and `/llms.txt` gives an overview.

## LAYOUT

- **LAYOUT-1** On phones, sports appear two per row, and filters and videos are rows to swipe through.
- **LAYOUT-3** On phones the home headline looks as on desktops, four lines with outlined words, but small and in the upper left corner. Each line of the quote fits on one line, and so does the copyright notice, in both languages.
- **LAYOUT-4** On desktops hero clips fill the whole width, sharp and without borders. The heroes of the sports are taller than the screen, so that at least three quarters of a clip stay visible even on wide, low screens; the title keeps to the lower edge of the screen until the hero ends.
- **LAYOUT-5** On sport pages the place name is small and left-aligned, with the country on its own line.
- **LAYOUT-2** On large monitors the layout scales up instead of staying a narrow column.

## A11Y

- **A11Y-1** Automated WCAG 2.2 AA checks report no violation on any page type, on desktop and phone.
- **A11Y-2** No page scrolls sideways on a 320 px wide screen.

## PERF

- **PERF-1** JavaScript stays under 15 KB compressed per page.
- **PERF-2** Before any video, a page transfers less than 700 KB on a phone, and no single image exceeds 200 KB.
- **PERF-3** Every hero clip is under 3 MB on desktop and under 1.6 MB on phones.
- **PERF-4** Cumulative layout shift stays under 0.1.
- **PERF-5** Hashed assets are served with an immutable cache header.

## SEC

- **SEC-1** A content security policy without inline scripts is sent, and no page violates it.
- **SEC-2** Every link that opens a new tab uses `rel="noopener noreferrer"`.
