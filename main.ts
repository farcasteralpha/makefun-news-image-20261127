import { copyFile, mkdir, chmod, readFile } from "node:fs/promises";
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

// Validate what we wrote: the bounty requires a whole PNG of at most
// 1 MiB and 1024 by 1024 pixels. Fail loudly here instead of letting
// a corrupt or wrong-sized file reach the judge.
const bytes = await readFile(dest);
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
  throw new Error("entry.png is not a PNG file");
}
if (bytes.length > 1048576) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB limit`);
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png is ${width}x${height}, expected 1024x1024`);
}
console.log(`wrote /output/entry.png (${bytes.length} bytes, ${width}x${height})`);
