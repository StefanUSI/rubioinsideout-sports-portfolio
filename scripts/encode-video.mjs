#!/usr/bin/env node
/**
 * Encodes the hero clips listed in media/clips.json into src/assets/video.
 *
 * Every master becomes a `wide` (desktop) and a `tall` (phone) crop that keeps
 * the athlete in frame, each as AV1 and H.264 plus a still, silent and capped
 * in length, so no visitor ever downloads the multi-megabyte master. Requires ffmpeg on PATH.
 *
 *   npm run media:video              encode clips whose output is missing
 *   npm run media:video -- skiing    re-encode specific clips
 *   … -- --wide skiing               only their desktop version (or --tall)
 */
import { execFile } from "node:child_process";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { promisify } from "node:util";

const run = promisify(execFile);
const OUT = "src/assets/video";
const { $comment: _, ...clips } = JSON.parse(readFileSync("media/clips.json", "utf8"));
/** Optional camera paths: { clip: { wide|tall: { size: [w, h], path: [[second, x, y], …] } } } */
const tracks = existsSync("media/tracks.json") ? JSON.parse(readFileSync("media/tracks.json", "utf8")) : {};
const only = process.argv.slice(2).filter((arg) => !arg.startsWith("--"));
const onlyVariant = process.argv.find((arg) => /^--(wide|tall)$/.test(arg))?.slice(2);

const VARIANTS = {
  // Landscape masters keep 16:9; portrait and square masters become 3:2.
  wide: (landscape) => (landscape ? [1600, 900] : [1080, 720]),
  tall: () => [720, 900],
};
const CODECS = {
  av1: (kbps) => ["-c:v", "libsvtav1", "-preset", "8", "-crf", "34", "-svtav1-params", `tune=0:mbr=${kbps}`],
  h264: (kbps) => ["-c:v", "libx264", "-preset", "medium", "-crf", "23", "-profile:v", "high", "-maxrate", `${kbps}k`, "-bufsize", `${kbps}k`],
};
/** File budgets in kilobytes (PERF-3). Short clips may use a higher bitrate than long ones. */
const BUDGET = { wide: 2250, tall: 1300 };
const bitrate = (variant, seconds) => Math.min(6000, Math.round((BUDGET[variant] * 8 * 0.92) / seconds));

/** Display size of a master, taking phone rotation metadata into account. */
async function probe(file) {
  const { stdout } = await run("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height:stream_side_data=rotation", "-of", "json", file]);
  const [s] = JSON.parse(stdout).streams;
  const rotated = (s.side_data_list ?? []).some((d) => Math.abs(d.rotation ?? 0) === 90);
  return rotated ? { w: s.height, h: s.width } : { w: s.width, h: s.height };
}

/** ffmpeg expression that moves linearly through [time, value] points. */
const follow = (points) =>
  points.reduceRight((rest, [t, v], i) => {
    const next = points[i + 1];
    return next ? `if(lt(t,${next[0]}),${v}+(${next[1] - v})*(t-${t})/${(next[0] - t).toFixed(2)},${rest})` : String(v);
  }, "0");

/** Crop that follows the athlete (media/tracks.json), or the middle of the frame without a track. */
function framing(clip, track, { w, h }, [outW, outH]) {
  const steps = clip.rotate ? [`rotate=${clip.rotate}*PI/180`] : [];
  if (track) {
    const [cw, ch] = track.size;
    const axis = (n) => follow(track.path.map((p) => [p[0], p[n]]));
    steps.push(`crop=${cw}:${ch}:'${axis(1)}':'${axis(2)}'`);
  } else {
    const cw = Math.floor(Math.min(w, (h * outW) / outH) / 2) * 2;
    steps.push(`crop=${cw}:${Math.floor((cw * outH) / outW / 2) * 2}`);
  }
  // Exact standard sizes: odd ones trip up some phone decoders.
  return [...steps, `scale=${outW}:${outH}:flags=lanczos`, "setsar=1"].join(",");
}

async function encode(name, clip) {
  const src = `media/video/${clip.src}`;
  const size = await probe(src);
  const { stdout } = await run("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", src]);
  const seconds = Math.min(clip.max, Number(stdout) - (clip.start ?? 0));
  for (const [variant, target] of Object.entries(VARIANTS)) {
    if (onlyVariant && variant !== onlyVariant) continue;
    const vf = framing(clip, tracks[name]?.[variant], size, target(size.w > size.h));
    const input = ["-v", "error", "-y", "-ss", String(clip.start ?? 0), "-t", String(clip.max), "-i", src, "-an", "-map_metadata", "-1"];
    for (const [codec, args] of Object.entries(CODECS)) {
      const out = `${OUT}/${name}-${variant}.${codec}.mp4`;
      if (existsSync(out) && !only.includes(name)) continue;
      await run("ffmpeg", [...input, "-vf", `${vf},fps=30,setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709,format=yuv420p`, ...args(bitrate(variant, seconds)), "-g", "150", "-movflags", "+faststart", out]);
    }
    // The picture shown until the video runs is a frame of that video, framed the same way.
    const still = `${OUT}/${name}-${variant}.jpg`;
    if (!existsSync(still) || only.includes(name)) {
      await run("ffmpeg", [...input, "-vf", `${vf},select='gte(t,${clip.still ?? 0.1})'`, "-frames:v", "1", "-q:v", "2", still]);
    }
  }
  console.log(`encoded ${name}`);
}

mkdirSync(OUT, { recursive: true });
const queue = Object.entries(clips).filter(([name]) => !only.length || only.includes(name));
// Two at a time: each encoder is already multi-threaded.
await Promise.all([0, 1].map(async () => { for (let job; (job = queue.shift()); ) await encode(...job); }));
