/**
 * Synergy map. Positions are percentages of the map: `at` on wide screens,
 * `phone` on narrow ones. `universal` sports support every other sport.
 */
export type Group = "winter" | "board" | "extreme" | "strength";
export const groupColors: Record<Group, string> = { winter: "#c8f04a", board: "#4af0c8", extreme: "#6aa8ff", strength: "#f0a84a" };

export const nodes: { sport: string; group: Group; at: [number, number]; phone: [number, number]; universal?: true }[] = [
  { sport: "skiing", group: "winter", at: [18, 26], phone: [18, 10] },
  { sport: "snowboarding", group: "winter", at: [32, 12], phone: [50, 6] },
  { sport: "iceskating", group: "winter", at: [8, 48], phone: [14, 48] },
  { sport: "inlineskating", group: "winter", at: [21, 56], phone: [20, 29] },
  { sport: "pumpfoiling", group: "board", at: [46, 20], phone: [82, 14] },
  { sport: "surfskating", group: "board", at: [60, 12], phone: [54, 25] },
  { sport: "freediving", group: "extreme", at: [80, 24], phone: [84, 36] },
  { sport: "highlining", group: "extreme", at: [66, 52], phone: [52, 50], universal: true },
  { sport: "mountaineering", group: "extreme", at: [88, 56], phone: [84, 62] },
  { sport: "weightlifting", group: "strength", at: [52, 84], phone: [66, 86], universal: true },
  { sport: "calisthenics", group: "strength", at: [33, 80], phone: [26, 78], universal: true },
];

const direct: [string, string][] = [
  ["skiing", "snowboarding"], ["skiing", "inlineskating"], ["inlineskating", "iceskating"], ["snowboarding", "pumpfoiling"],
  ["snowboarding", "surfskating"], ["freediving", "highlining"], ["highlining", "mountaineering"],
];

const key = (a: string, b: string) => [a, b].sort().join("+");

/** All links, direct ones first; a pair is never listed twice. */
export const edges: { a: string; b: string; kind: "direct" | "universal" }[] = (() => {
  const seen = new Set(direct.map(([a, b]) => key(a, b)));
  const list: { a: string; b: string; kind: "direct" | "universal" }[] = direct.map(([a, b]) => ({ a, b, kind: "direct" }));
  for (const hub of nodes.filter((n) => n.universal)) {
    for (const { sport } of nodes) {
      if (sport === hub.sport || seen.has(key(hub.sport, sport))) continue;
      seen.add(key(hub.sport, sport));
      list.push({ a: hub.sport, b: sport, kind: "universal" });
    }
  }
  return list;
})();
