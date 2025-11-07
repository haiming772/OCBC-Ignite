import { copyFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

/**
 * Copies manifest.json into the build output. TODO: Extend to copy assets.
 */
function copyManifest() {
  const cwd = process.cwd();
  const distDir = resolve(cwd, "dist");
  mkdirSync(distDir, { recursive: true });
  copyFileSync(resolve(cwd, "manifest.json"), resolve(distDir, "manifest.json"));
  console.log("Manifest copied to dist/manifest.json");
}

copyManifest();
