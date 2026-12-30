import { readFileSync, statSync } from "node:fs";
import type { MiddlewareHandler } from "hono";

interface VersionedAsset {
  modified: number;
  url: string;
}

const assets = new Map<string, VersionedAsset>();

export function asset(path: string) {
  const file = `./public${path}`;
  const modified = statSync(file, { throwIfNoEntry: false })?.mtimeMs;

  if (modified === undefined) return path;

  const cached = assets.get(path);

  if (cached?.modified === modified) return cached.url;

  const version = Bun.hash(readFileSync(file)).toString(36);
  const url = `${path}?v=${version}`;

  assets.set(path, { modified, url });

  return url;
}

export const cacheStatic: MiddlewareHandler = async (c, next) => {
  await next();

  if (!c.res.ok) return;

  const immutable =
    c.req.query("v") !== undefined || c.req.path.startsWith("/static/fonts/");

  c.header(
    "Cache-Control",
    immutable ? "public, max-age=31536000, immutable" : "public, max-age=3600",
  );
};
