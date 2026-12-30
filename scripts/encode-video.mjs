#!/usr/bin/env node
/**
 * Encodes the hero clips listed in media/clips.json into src/assets/video.
 *
 * Every master becomes a `wide` (desktop) and a `tall` (phone) crop, each as
 * AV1 with an H.264 fallback, silent and capped in length, so no visitor ever
 * downloads the multi-megabyte master. Requires ffmpeg on PATH.
 *
 *   npm run media:video              encode clips whose output is missing
 *   npm run media:video -- skiing    re-encode specific clips
 */
import { execFile } from "node:child_process";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { promisify } from "node:util";

const run = promisify(execFile);
const OUT = "src/assets/video";
const { $comment: _, ...clips } = JSON.parse(readFileSync("media/clips.json", "utf8"));
const only = process.argv.slice(2);

const VARIANTS = {
  // Landscape masters keep 16:9; portrait and square masters are cropped to 3:2.
  wide: ({ w, h }) => (w > h ? { ar: 16 / 9, width: 1600 } : { ar: 3 / 2, width: 1080 }),
  tall: () => ({ ar: 9 / 16, width: 540 }),
};
const CODECS = {
  av1: ["-c:v", "libsvtav1", "-preset", "8", "-crf", "42"],
  h264: ["-c:v", "libx264", "-preset", "slow", "-crf", "28", "-profile:v", "high"],
};
/** Bitrate ceilings keep busy scenes (snow, fireworks) within PERF-3. */
const CAPS = {
  av1: { wide: ["-svtav1-params", "tune=0:mbr=1700"], tall: ["-svtav1-params", "tune=0:mbr=750"] },
  h264: { wide: ["-maxrate", "1850k", "-bufsize", "2700k"], tall: ["-maxrate", "850k", "-bufsize", "1300k"] },
};

/** Display size of a master, taking phone rotation metadata into account. */
async function probe(file) {
  const { stdout } = await run("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height:stream_side_data=rotation", "-of", "json", file]);
  const [s] = JSON.parse(stdout).streams;
  const rotated = (s.side_data_list ?? []).some((d) => Math.abs(d.rotation ?? 0) === 90);
  return rotated ? { w: s.height, h: s.width } : { w: s.width, h: s.height };
}

function cropFilter({ w, h }, { ar, width }, clip) {
  const usableW = Math.floor(w * (1 - (clip.trimRight ?? 0)));
  const cw = Math.floor(Math.min(usableW, h * ar) / 2) * 2;
  const ch = Math.floor(Math.min(h, cw / ar) / 2) * 2;
  const x = Math.round((usableW - cw) * (clip.focusX ?? 0.5));
  const y = Math.round((h - ch) * (clip.focusY ?? 0.5));
  // Exact standard sizes such as 540x960: odd ones trip up some phone decoders.
  const outW = Math.min(width, cw);
  const outH = Math.round(outW / ar / 2) * 2;
  return `crop=${cw}:${ch}:${x}:${y},scale=${outW}:${outH}:flags=lanczos,setsar=1`;
}

async function encode(name, clip) {
  const src = `media/video/${clip.src}`;
  const size = await probe(src);
  for (const [variant, target] of Object.entries(VARIANTS)) {
    const vf = cropFilter(size, target(size), clip);
    for (const [codec, args] of Object.entries(CODECS)) {
      const out = `${OUT}/${name}-${variant}.${codec}.mp4`;
      if (existsSync(out) && !only.includes(name)) continue;
      await run("ffmpeg", ["-v", "error", "-y", "-ss", String(clip.start ?? 0), "-t", String(clip.max), "-i", src, "-an", "-map_metadata", "-1", "-vf", `${vf},fps=30,setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709,format=yuv420p`, ...args, ...CAPS[codec][variant], "-g", "150", "-movflags", "+faststart", out]);
    }
  }
  if (clip.still !== undefined) {
    // A sharp frame doubles as the poster where the only photo is tiny.
    const vf = cropFilter(size, { ar: size.w > size.h ? 16 / 9 : size.w / size.h, width: 1920 }, clip);
    await run("ffmpeg", ["-v", "error", "-y", "-ss", String(clip.still), "-i", src, "-frames:v", "1", "-map_metadata", "-1", "-vf", vf, "-q:v", "2", `src/assets/sports/${name}/hero.jpg`]);
  }
  console.log(`encoded ${name}`);
}

mkdirSync(OUT, { recursive: true });
const queue = Object.entries(clips).filter(([name]) => !only.length || only.includes(name));
// Two at a time: each encoder is already multi-threaded.
await Promise.all([0, 1].map(async () => { for (let job; (job = queue.shift()); ) await encode(...job); }));
