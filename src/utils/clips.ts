/** Resolves encoded hero clips (see media/clips.json) to their hashed URLs. */
const files = import.meta.glob<string>("../assets/video/*.mp4", { eager: true, query: "?url", import: "default" });

export interface Clip { wide: [av1: string, h264: string]; tall: [av1: string, h264: string]; label?: string }

export function getClip(name: string, label?: string): Clip {
  const url = (variant: string, codec: string) => {
    const file = files[`../assets/video/${name}-${variant}.${codec}.mp4`];
    if (!file) throw new Error(`Missing clip "${name}-${variant}.${codec}.mp4". Run: npm run media:video`);
    return file;
  };
  return { wide: [url("wide", "av1"), url("wide", "h264")], tall: [url("tall", "av1"), url("tall", "h264")], ...(label && { label }) };
}
