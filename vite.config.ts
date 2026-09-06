// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    // Every one of these pages renders the same HTML for every visitor (no auth,
    // cookies, or per-user data), so prerender them at build time.
    pages: [
      { path: "/" },
      { path: "/episodes" },
      { path: "/glossary" },
      { path: "/about" },
      { path: "/guest" },
      { path: "/sponsor" },
      { path: "/faq" },
    ],
    prerender: { enabled: true, autoStaticPathsDiscovery: false },
  },
});
