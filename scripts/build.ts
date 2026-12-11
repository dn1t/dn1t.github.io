import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

import { build } from "vite";

const tmp = path.resolve(".build");
const out = path.resolve("dist");

await build({
  logLevel: "warn",
  build: {
    ssr: "src/render.tsx",
    outDir: tmp,
    emptyOutDir: true,
    ssrEmitAssets: true,
    copyPublicDir: false,
  },
});

const { page } = await import(pathToFileURL(path.join(tmp, "render.js")).href);

await fs.rm(out, { recursive: true, force: true });
await fs.cp("public", out, { recursive: true });

const assets = path.join(tmp, "assets");
if (await fs.stat(assets).catch(() => null)) {
  await fs.cp(assets, path.join(out, "assets"), { recursive: true });
}

await fs.writeFile(path.join(out, "index.html"), page);
console.log("dist/index.html");
await fs.rm(tmp, { recursive: true, force: true });
