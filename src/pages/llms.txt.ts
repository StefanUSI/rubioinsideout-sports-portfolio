/**
 * Plain-text overview for AI assistants (https://llmstxt.org), generated from
 * the same content as the pages so that it can never disagree with them.
 */
import type { APIRoute } from "astro";
import { services } from "../data/services";
import { site } from "../data/site";
import { useUi } from "../data/ui";
import { videos } from "../data/videos";
import { getSports } from "../utils/sports";

export const GET: APIRoute = async () => {
  const t = useUi("en");
  const link = (path: string) => new URL(path, site.url).href;
  const text = `# ${site.author} (${site.brand})

> ${t.home.description}

${t.home.about.join("\n\n")}

## Sports

${(await getSports()).map(({ id, data: { en } }) => `- [${en.name}](${link(`/${id}`)}): ${en.description}`).join("\n")}
- [${t.handstands.name}](${link("/handstands")}): ${t.handstands.description}

## Services

${services.map((s) => `- [${s.title.en}](${s.link ?? link("/services")}): ${s.text.en}`).join("\n")}

## Contact and channels

- [Contact form](${link("/#contact")})
- [YouTube](${site.social.youtube}): ${videos.length} of the videos are listed at ${link("/videos")}
- [Instagram](${site.social.instagram}), handstands on [@rubioupsidedown](${site.social.instagramHandstands})

German versions of all pages are under ${link("/de")}.
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
