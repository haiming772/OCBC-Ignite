import { defineConfig } from "tsup";

/**
 * Bundles MV3 scripts while copying the manifest for distribution.
 */
export default defineConfig((options) => ({
  entry: ["src/background.ts", "src/contentScript.ts"],
  format: "iife",
  sourcemap: true,
  outDir: "dist",
  clean: options.watch ? false : true,
  dts: false,
  treeshake: true,
  splitting: false,
  minify: false,
  outExtension: () => ({ js: ".js" }),
  onSuccess: "pnpm copy:manifest"
}));
