// Neon Clash — entrypoint (Node 22, standard library only).
// Short-lived program: copy the game files to the output directory and
// exit immediately. The previous version started a persistent static file
// server that never exits, but the grader gives the program 10 seconds
// and requires it to run to completion. Same pattern as the news-image
// entries' main.ts. No network access; no server, no listener.
import { copyFileSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const outDir: string = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const indexPath = new URL("./index.html", import.meta.url);
copyFileSync(indexPath, join(outDir, "index.html"));
console.log(
  `copied index.html (${statSync(join(outDir, "index.html")).size} bytes) to ${outDir}`,
);

const shotsDir = new URL("./screenshots/", import.meta.url);
const outShots = join(outDir, "screenshots");
mkdirSync(outShots, { recursive: true });
const shotNames = readdirSync(shotsDir);
for (const name of shotNames) {
  copyFileSync(new URL(`./screenshots/${name}`, import.meta.url), join(outShots, name));
  console.log(
    `copied screenshots/${name} (${statSync(join(outShots, name)).size} bytes) to ${outShots}`,
  );
}
console.log(`Neon Clash entrypoint done: copied ${1 + shotNames.length} files to ${outDir}`);
// Exits here: no server, no listener, nothing left running.
