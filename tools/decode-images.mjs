import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const manifestPath = join(here, "images.b64.txt");
const outDir = join(here, "..", "public", "images");

export function restoreImages() {
  if (!existsSync(manifestPath)) return { restored: 0, total: 0, hasManifest: false };

  const entries = readFileSync(manifestPath, "utf8")
    .split("\n")
    .filter(Boolean)
    .map((line) => {
      const split = line.indexOf("|");
      return { name: line.slice(0, split), data: Buffer.from(line.slice(split + 1), "base64") };
    });

  const missing = entries.filter((entry) => !existsSync(join(outDir, entry.name)));
  if (missing.length === 0) return { restored: 0, total: entries.length, hasManifest: true };

  mkdirSync(outDir, { recursive: true });
  for (const entry of missing) writeFileSync(join(outDir, entry.name), entry.data);

  return { restored: missing.length, total: entries.length, hasManifest: true };
}

const invokedDirectly =
  process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;

if (invokedDirectly) {
  const result = restoreImages();
  if (!result.hasManifest) {
    console.error("Could not find tools/images.b64.txt — run this from the extracted project folder.");
    process.exit(1);
  }
  if (result.restored === 0) {
    console.log(`All ${result.total} photographs are already present in public/images/`);
  } else {
    console.log(`Restored ${result.restored} of ${result.total} photographs into public/images/`);
  }
  console.log("You can now run: npm install && npm run dev");
}
