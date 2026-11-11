import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { fileURLToPath } from "node:url";

export default defineConfig({
  root: fileURLToPath(new URL(".", import.meta.url)),
  base: "/rqi/",
  plugins: [react()],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
    dedupe: ["react", "react-dom", "react/jsx-runtime"],
  },
  // The supplied Tailwind 4 CSS is already compiled; do not apply KAEC's Tailwind 3 config.
  css: { postcss: { plugins: [] } },
  build: {
    outDir: fileURLToPath(new URL("../dist/rqi", import.meta.url)),
    emptyOutDir: true,
  },
  server: { host: "127.0.0.1", port: 5175, strictPort: true },
});
