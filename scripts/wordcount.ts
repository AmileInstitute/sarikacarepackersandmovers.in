// Usage: node --experimental-strip-types --no-warnings --import ./scripts/ts-resolve.mjs scripts/wordcount.ts
// Counts the visible words on each service and area page from its content file.
import { readdirSync } from "node:fs";
const dirs = [new URL("../src/content/services/", import.meta.url), new URL("../src/content/areas/", import.meta.url)];
const strip = (s: string) => s.replace(/\[([^\]]+)\]\([^)\s]+\)|\*\*([^*]+)\*\*/g, (_m, a, b) => a ?? b);
const words = (s: string) => strip(s).split(/\s+/).filter(Boolean).length;
const SKIP = ["place", "slug", "id", "src", "related", "updated", "primaryKeyword", "secondaryKeywords", "serviceType", "metaTitle", "description", "icon", "image", "kind", "value", "highlight", "tone", "style", "unit"];
const VISUAL = ["table", "chart", "glance"];
const walk = (v: unknown, prose = false): number => {
  if (typeof v === "string") return words(v);
  if (Array.isArray(v)) return v.reduce((n, x) => n + walk(x, prose), 0);
  if (v && typeof v === "object")
    return Object.entries(v).reduce((n, [k, x]) => (SKIP.includes(k) || (prose && VISUAL.includes(k)) ? n : n + walk(x, prose)), 0);
  return 0;
};
for (const dir of dirs) for (const f of readdirSync(dir).filter((f) => f.endsWith(".ts") && !["types.ts", "rich.ts", "index.ts"].includes(f))) {
  const mod = await import(new URL(f, dir).href);
  for (const v of Object.values(mod))
    if (v && typeof v === "object" && "sections" in (v as object)) {
      // "main" = prose without the Nearby block, which grows with every new area page.
      const nearby = "nearby" in (v as object) ? walk((v as { nearby: unknown }).nearby, true) : 0;
      console.log(f.padEnd(28), "total", walk(v), " prose", walk(v, true), " main", walk(v, true) - nearby);
    }
}
