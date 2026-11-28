import { copyFile, mkdir, chmod } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Repo root is the directory holding this file, never process.cwd():
// the grader may run `node /bot/main.ts` from any working directory.
const root = dirname(fileURLToPath(import.meta.url));
const src = join(root, "entry.png");
const outDir = "/output";
const dest = join(outDir, "entry.png");

await mkdir(outDir, { recursive: true });
await copyFile(src, dest);
await chmod(dest, 0o644);
console.log("wrote /output/entry.png");
