// npm never puts .gitignore or .npmignore files inside a published package.
// Relevo's template has one (.relevo/.gitignore), so this build step saves the
// contents of those files into dist/ignored-files.json, and the CLI writes them
// back when it copies the template.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const LEFT_OUT = new Set([".gitignore", ".npmignore"]);
const bundled = {};

function walk(relativeDir) {
  for (const entry of readdirSync(join(root, relativeDir), { withFileTypes: true })) {
    const relativePath = `${relativeDir}/${entry.name}`;
    if (entry.isDirectory()) walk(relativePath);
    else if (LEFT_OUT.has(entry.name)) bundled[relativePath] = readFileSync(join(root, relativePath), "utf8");
  }
}

walk("template");
walk("adapters");

mkdirSync(join(root, "dist"), { recursive: true });
writeFileSync(join(root, "dist", "ignored-files.json"), `${JSON.stringify(bundled, null, 2)}\n`);
console.log(`Bundled ${Object.keys(bundled).length} file(s) npm would leave out.`);
