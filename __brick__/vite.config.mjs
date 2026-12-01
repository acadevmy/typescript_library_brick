import { resolve } from "path";
import { defineConfig } from "vite";
import dts from "vite-plugin-dts";

export default defineConfig({
  build: {
    lib: {
      name: 'index',
      entry: [resolve(import.meta.dirname, "src/index.ts")],
      tsconfigPath: 'tsconfig.build.json',
      treeshake: true,
    },
    tsconfigPath: 'tsconfig.build.json',
    emptyOutDir: true,
    minify: true,
    manifest: true,
    sourcemap: true,
    outDir: 'dist',
    ssrEmitAssets: true,
    write: true,
    reportCompressedSize: true,
    cssMinify: false,
    ssr: true,
    ssrManifest: true,
    assetsDir: "src/assets",
    chunkSizeWarningLimit: 500,
    rolldownOptions: {
      treeshake: true,
      output: [
        { format: "es", entryFileNames: "index.mjs" },
        { format: "cjs", entryFileNames: "index.cjs" },
        { format: "iife", entryFileNames: "index.iife.js", name: "index" },
        { format: "umd", entryFileNames: "index.umd.js", name: "index" },
      ],
    }
  },
  plugins: [
    dts({
      include: ["src/"],
      tsconfigPath: 'tsconfig.build.json',
    }),
  ],
});
