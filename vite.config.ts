import solid from "@solidjs/vite-plugin";
import { defineConfig, type Plugin } from "vite";

const pages = (): Plugin => ({
  name: "tica:pages",
  configureServer(server) {
    return () => {
      server.middlewares.use(async (req, res, next) => {
        if (req.method !== "GET" || !req.headers.accept?.includes("text/html")) return next();

        try {
          const path = new URL(req.url ?? "/", "http://localhost").pathname;
          const { page } = await server.ssrLoadModule("/src/render.tsx");
          const html = await server.transformIndexHtml(path, page);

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
