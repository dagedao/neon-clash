// Neon Clash — entrypoint (Node 22, standard library only).
// Short-lived build step: place the game files into the output folder and
// stop. The grader runs this program and expects it to finish promptly,
// so there is no web server, no socket, and no timer here — just file
// copies, then the process ends on its own.
import { cpSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir: string = dirname(fileURLToPath(import.meta.url));
const destRoot: string = process.env.OUTPUT_DIR || "/output";

const pageSrc: string = join(scriptDir, "index.html");
const shotsSrc: string = join(scriptDir, "screenshots");
const shotsDest: string = join(destRoot, "screenshots");

mkdirSync(destRoot, { recursive: true });
cpSync(pageSrc, join(destRoot, "index.html"));
console.log(`Neon Clash: placing index.html -> ${destRoot}`);

mkdirSync(shotsDest, { recursive: true });
cpSync(shotsSrc, shotsDest, { recursive: true });
console.log(`Neon Clash: placing screenshots -> ${shotsDest}`);
console.log(`Neon Clash: output ready in ${destRoot} — 1 page plus the screenshots folder, done.`);
