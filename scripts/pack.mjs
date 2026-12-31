// Makes the file to upload to the hosting: npm run pack
import { spawnSync } from "node:child_process";
import { existsSync, statSync } from "node:fs";

const file = "ititans-website.tar.gz";
/** Only these go in. The data folder, passwords and node_modules stay on this computer. */
const parts = [
  "app",
  "components",
  "lib",
  "public",
  "scripts",
  "instrumentation.js",
  "jsconfig.json",
  "next.config.mjs",
  "package-lock.json",
  "package.json",
  "proxy.js",
].filter((name) => existsSync(name));
const { status, error } = spawnSync("tar", ["-czf", file, ...parts], { stdio: "inherit" });
if (error || status) {
  console.error("The file could not be made.", error?.message ?? "");
  process.exit(1);
}
console.log(`\nReady: ${file} (${(statSync(file).size / 1024 / 1024).toFixed(1)} MB)\nUpload this file to your hosting.\n`);
