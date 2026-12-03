import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import dts from "vite-plugin-dts";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    dts({
      tsconfigPath: "./tsconfig.app.json",
      include: ['lib'],
    }),
  ],
  build: {
    sourcemap: true, // Generates separate .map files for debugging
    lib: {
      entry: resolve(import.meta.dirname, "lib/index.ts"),
      name: "csscomponents", // global var name for UMD / IIFE builds
      fileName: "csscomponents",
    },
    rollupOptions: {
      // externalize deps we don't want bundled
      external: ['react', 'react-dom', 'react/jsx-runtime']
    }
  }
})
