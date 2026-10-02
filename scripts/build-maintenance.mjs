import { copyFile, mkdir, rm, writeFile } from "node:fs/promises";

const output = new URL("../out/", import.meta.url);
const page = new URL("../maintenance/index.html", import.meta.url);

// Publish only the maintenance page, including for old URLs via Pages' 404.
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await copyFile(page, new URL("index.html", output));
await copyFile(page, new URL("404.html", output));
await writeFile(new URL(".nojekyll", output), "");

console.log("Maintenance site ready in out/");
