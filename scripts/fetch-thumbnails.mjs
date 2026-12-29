#!/usr/bin/env node
/**
 * Downloads missing YouTube thumbnails into src/assets/youtube before a build,
 * so visitors get them from this site instead of from YouTube. Without network
 * access the build still succeeds: VideoCard then shows the sport's own photo.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUT = "src/assets/youtube";
const ids = [...readFileSync("src/data/videos.ts", "utf8").matchAll(/\bid: "([\w-]{11})"/g)].map((m) => m[1]);
const missing = ids.filter((id) => !existsSync(`${OUT}/${id}.jpg`));
mkdirSync(OUT, { recursive: true });

const results = await Promise.allSettled(
  missing.map(async (id) => {
    // maxresdefault does not exist for every video, hqdefault always does.
    for (const size of ["maxresdefault", "hqdefault"]) {
      const response = await fetch(`https://i.ytimg.com/vi/${id}/${size}.jpg`, { signal: AbortSignal.timeout(10_000) });
      if (response.ok) return writeFileSync(`${OUT}/${id}.jpg`, Buffer.from(await response.arrayBuffer()));
      if (response.status !== 404) throw new Error(`HTTP ${response.status}`);
    }
    throw new Error("no thumbnail");
  }),
);
const failed = results.filter((r) => r.status === "rejected").length;
console.log(`Thumbnails: ${ids.length - missing.length} present, ${missing.length - failed} fetched, ${failed} unavailable`);
