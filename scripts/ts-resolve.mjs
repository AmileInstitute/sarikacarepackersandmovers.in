// Lets plain Node resolve extensionless relative imports to .ts files (for scripts/wordcount.ts).
import { register } from "node:module";
register("data:text/javascript," + encodeURIComponent(`
export async function resolve(spec, ctx, next) {
  try { return await next(spec, ctx); }
  catch (e) { if (spec.startsWith(".")) return next(spec + ".ts", ctx); throw e; }
}`));
