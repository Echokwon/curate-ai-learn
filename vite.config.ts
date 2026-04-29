import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// Build version stamp — used for cache busting on each deploy
const BUILD_VERSION = Date.now().toString();

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  define: {
    __BUILD_VERSION__: JSON.stringify(BUILD_VERSION),
  },
  plugins: [
    react(),
    mode === "development" && componentTagger(),
    {
      name: "html-build-version",
      transformIndexHtml(html: string) {
        return html
          .replace(/%BUILD_VERSION%/g, BUILD_VERSION)
          .replace(
            /(<script\s+type="module"\s+src="\/src\/main\.tsx")(\s*><\/script>)/,
            `$1?v=${BUILD_VERSION}$2`,
          );
      },
    },
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
     dedupe: ["react", "react-dom", "react/jsx-runtime"],
  },
   optimizeDeps: {
     include: ["@tanstack/react-query", "@tiptap/react", "@tiptap/starter-kit"],
   },
}));
