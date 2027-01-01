// Static export for GitHub Pages: `npm run build:pages` writes the site to ./out
// Works the same on Linux, macOS and Windows (no shell-specific env syntax).
import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { join } from "node:path";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/ShahBaz-DashBoard";
const env = {
  ...process.env,
  NEXT_PUBLIC_DEPLOY_TARGET: "pages",
  NEXT_PUBLIC_BASE_PATH: basePath,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL ?? `https://shahbazteam.github.io${basePath}`,
};

const result = spawnSync("npx", ["next", "build"], { stdio: "inherit", env, shell: process.platform === "win32" });
if (result.status !== 0) process.exit(result.status ?? 1);

// GitHub Pages runs Jekyll by default, which drops folders starting with "_" (like _next).
writeFileSync(join("out", ".nojekyll"), "");
console.log(`\nStatic export ready in ./out (base path ${basePath}).`);
