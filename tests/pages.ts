import { readdirSync } from "node:fs";

export const sports = readdirSync("src/content/sports").map((f) => f.replace(".yaml", ""));
export const paths = ["/", "/handstands", "/videos", "/services", "/legal", "/privacy", ...sports.map((s) => `/${s}`)];
export const german = (path: string) => (path === "/" ? "/de" : `/de${path}`);
export const allPages = paths.flatMap((p) => [p, german(p)]);
/** One page per template, for checks that are slow or depend only on layout. */
export const templates = ["/", "/de", "/handstands", "/videos", "/services", "/privacy", "/skiing", "/freediving", "/inlineskating", "/iceskating", "/viaferrata", "/404"];
