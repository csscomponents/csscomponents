import { defineConfig } from "vite";
import dts from "vite-plugin-dts";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [
    react(),
    dts({
      tsconfigPath: "./tsconfig.app.json",
      include: ["lib"],
      // Exclude test and setup files from type generation
      exclude: [
        "**/*.test.ts",
        "**/*.test.tsx",
        "**/setupTests.ts",
      ],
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
      // Externalize deps and ensure test/setup files are never bundled
      external: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        /\.test\.tsx?$/,
        /setupTests\.ts$/,
      ],
    },
  },
});
