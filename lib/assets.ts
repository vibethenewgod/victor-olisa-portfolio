import fs from "node:fs";
import path from "node:path";

/**
 * Returns the path only if the file is actually in /public.
 *
 * Server components only. It means a missing photo degrades to the layout
 * without it, rather than to a broken image — so a path can be set in the data
 * before the file lands, and nothing has to be switched on afterwards.
 */
export function publicAsset(src?: string): string | undefined {
  if (!src) return undefined;
  try {
    const rel = src.replace(/^\//, "");
    return fs.existsSync(path.join(process.cwd(), "public", rel)) ? src : undefined;
  } catch {
    return undefined;
  }
}
