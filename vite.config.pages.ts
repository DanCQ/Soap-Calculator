import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/**
 * Static client build for GitHub Pages.
 *
 * `vite.config.ts` stays the dev and Vercel server (Nitro, auth, database).
 * This config prerenders the client into static files under the
 * `/Soap-Calculator/` subpath Pages uses for this repository. TanStack Start
 * copies that Vite `base` into the router basepath at build time. The server
 * bundle exists only so the prerender step can run; Pages does not deploy it.
 */
export default defineConfig({
  base: "/Soap-Calculator/",
  resolve: { tsconfigPaths: true },
  plugins: [
    tailwindcss(),
    tanstackStart({
      // Prerender the calculator into index.html. SPA shell mode leaves the
      // body empty and the client hydrate then throws a mismatch.
      prerender: {
        enabled: true,
        crawlLinks: false,
      },
    }),
    viteReact(),
  ],
});
