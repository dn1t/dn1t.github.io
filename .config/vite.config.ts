import solid from "@solidjs/vite-plugin";
import { defineConfig, type Plugin } from "vite";

import { buildSymbols, withSymbols } from "../scripts/symbols.ts";

const pages = (): Plugin => ({
  name: "tica:pages",
  configureServer(server) {
    const fonts = new Map<string, Buffer>();

    server.middlewares.use((req, res, next) => {
      const file = req.url?.match(/^\/assets\/(symbols-[0-9a-f]+\.woff2)$/)?.[1];
      const bytes = file && fonts.get(file);
      if (!bytes) return next();
      res.statusCode = 200;
      res.setHeader("Content-Type", "font/woff2");
      res.end(bytes);
    });

    return () => {
      server.middlewares.use(async (req, res, next) => {
        if (req.method !== "GET" || !req.headers.accept?.includes("text/html")) return next();

        try {
          const path = new URL(req.url ?? "/", "http://localhost").pathname;
          const { page } = await server.ssrLoadModule("/src/render.tsx");
          const symbols = await buildSymbols([page]);
          fonts.set(symbols.file, symbols.bytes);
          const html = await server.transformIndexHtml(path, withSymbols(page, symbols));

          res.statusCode = 200;
          res.setHeader("Content-Type", "text/html; charset=utf-8");
          res.end(html);
        } catch (error) {
          server.ssrFixStacktrace(error as Error);
          next(error);
        }
      });
    };
  },
});

export default defineConfig({
  appType: "custom",
  plugins: [solid(), pages()],
  server: { port: 4321 },
});
