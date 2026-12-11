#!/usr/bin/env node
import { execFileSync, spawnSync } from "node:child_process";
import {
  appendFileSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { emitKeypressEvents } from "node:readline";
import { createInterface } from "node:readline/promises";
import { fileURLToPath } from "node:url";
import { parseArgs, styleText } from "node:util";
import { buildPanel } from "./status.js";

/** Root of the installed package: this file is <root>/dist/cli.js. */
const packageRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const templateDir = join(packageRoot, "template");
const adaptersDir = join(packageRoot, "adapters");

const NO_ADAPTER = "none";
const PACKAGE = "@yotfil/relevo-ai";
/** Inside a project, the file that says which version of Relevo its instructions come from. */
const VERSION_FILE = join(".relevo", "framework", "VERSION");
const EXCLUDE_HEADER = "# Relevo, kept on this machine only (relevo init --local)";

interface AdapterInfo {
  /** How the adapter is shown to the user. */
  label: string;
  /** What the user types in that harness to run the pickup command. */
  pickup: string;
  /**
   * Set when the harness does not read AGENTS.md by itself: the file it does read,
   * and the line that makes that file import AGENTS.md.
   */
  instructions?: { file: string; importLine: string };
}

/** What the CLI knows about each folder in adapters/. A folder not listed here still installs. */
const ADAPTERS: Record<string, AdapterInfo> = {
  "claude-code": {
    label: "Claude Code",
    pickup: "/rv-pickup",
    instructions: { file: "CLAUDE.md", importLine: "@AGENTS.md" },
  },
  codex: { label: "Codex CLI", pickup: "$rv-pickup" },
  cursor: { label: "Cursor", pickup: "/rv-pickup" },
  "gemini-cli": {
    label: "Gemini CLI",
    pickup: "/rv-pickup",
    instructions: { file: "GEMINI.md", importLine: "@./AGENTS.md" },
  },
  kiro: { label: "Kiro", pickup: "/rv-pickup (or #rv-pickup)" },
};
const labelOf = (adapter: string): string => ADAPTERS[adapter]?.label ?? adapter;

const HELP = `Relevo: build an application with AI, in stages, handing the work from one context to the next.

Usage:
  relevo init [options]   Add Relevo to the current folder
  relevo update           Bring the Relevo of the current folder up to date
  relevo status [--open]  Build the page that shows the whole project at a glance

Options for init:
  --adapter <names>  Harness adapters to add, separated by commas: ${listAdapters().join(", ")}, or ${NO_ADAPTER}.
                     Asked with a menu if omitted.
  --local            Keep Relevo out of the repository: its files stay on this machine and are
                     not committed. Asked if omitted, when the folder is a git repository.
  -y, --yes          Do not ask anything. Adds no adapter unless --adapter is given, and is
                     not local unless --local is given.

Other:
  -h, --help         Show this help
  -v, --version      Show the version of the command and, inside a project with Relevo, the
                     version of the project, saying whether it is behind

init never overwrites a file that already exists.

update replaces Relevo's own instructions (.relevo/framework/, its AGENTS.md and the commands of
the adapters already installed) with the newest version, downloading it from npm when this machine
has an older one. It never touches what the project produced: state.md, project/, design/, specs/
and local.md.

status reads the project's files in .relevo/ and writes .relevo/status.html. It shows only what
those files say. --open also opens the page in the browser.`;

/** The user left with Ctrl+C. */
class Cancelled extends Error {}

/**
 * Files npm leaves out of every package (.gitignore), saved at build time as
 * { "template/.relevo/.gitignore": "<contents>" }. See scripts/bundle-ignored.mjs.
 */
function loadIgnoredFiles(): Record<string, string> {
  const file = join(packageRoot, "dist", "ignored-files.json");
  if (!existsSync(file)) return {};
  return JSON.parse(readFileSync(file, "utf8")) as Record<string, string>;
}
const ignoredFiles = loadIgnoredFiles();

/** The bundled files that belong under `sourceDir`, as paths relative to it. */
function bundledUnder(sourceDir: string): Map<string, string> {
  const prefix = `${relative(packageRoot, sourceDir).split(sep).join("/")}/`;
  const found = new Map<string, string>();
  for (const [path, contents] of Object.entries(ignoredFiles)) {
    if (path.startsWith(prefix)) found.set(join(...path.slice(prefix.length).split("/")), contents);
  }
  return found;
}

interface CopyResult {
  created: string[];
  skipped: string[];
}

function listAdapters(): string[] {
  if (!existsSync(adaptersDir)) return [];
  return readdirSync(adaptersDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

/** Every file under `dir`, as paths relative to it. */
function listFiles(dir: string, prefix = ""): string[] {
  const files: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".DS_Store") continue;
    const relativePath = prefix ? join(prefix, entry.name) : entry.name;
    if (entry.isDirectory()) {
      files.push(...listFiles(join(dir, entry.name), relativePath));
    } else {
      files.push(relativePath);
    }
  }
  return files.sort();
}

/** Every file an install of `sourceDir` creates: the ones on disk plus the bundled ones. */
function installableFiles(sourceDir: string): string[] {
  return [...new Set([...listFiles(sourceDir), ...bundledUnder(sourceDir).keys()])].sort();
}

/** Copies `sourceDir` into `targetDir`. A file that already exists is left as it is. */
function copyMissing(sourceDir: string, targetDir: string, result: CopyResult): void {
  const bundled = bundledUnder(sourceDir);
  for (const file of installableFiles(sourceDir)) {
    const target = join(targetDir, file);
    if (existsSync(target)) {
      if (!result.skipped.includes(file)) result.skipped.push(file);
      continue;
    }
    mkdirSync(dirname(target), { recursive: true });
    const source = join(sourceDir, file);
    if (existsSync(source)) copyFileSync(source, target);
    else writeFileSync(target, bundled.get(file) ?? "");
    result.created.push(file);
  }
}

/** True when the file already imports AGENTS.md, written as "@AGENTS.md" or "@./AGENTS.md". */
function importsAgents(file: string): boolean {
  return readFileSync(file, "utf8")
    .split(/\r?\n/)
    .some((line) => /^@(\.\/)?AGENTS\.md$/.test(line.trim()));
}

function appendImport(file: string, importLine: string): void {
  const current = readFileSync(file, "utf8");
  const separator = current.endsWith("\n") ? "\n" : "\n\n";
  appendFileSync(file, `${separator}${importLine}\n`);
}

interface Choice {
  value: string;
  label: string;
}

/**
 * A menu the user moves through with the arrow keys, checking any number of options.
 * Resolves with the checked values, in the order of `choices`.
 */
function multiSelect(question: string, choices: Choice[], checkedAtStart: string[]): Promise<string[]> {
  return new Promise((resolve, reject) => {
    const { stdin, stdout } = process;
    const checked = new Set(checkedAtStart);
    let cursor = 0;
    let drawnLines = 0;

    const erase = (): void => {
      if (drawnLines > 0) stdout.write(`\x1b[${drawnLines}A\x1b[0J`);
    };
    const draw = (): void => {
      erase();
      const lines = [
        styleText("bold", question),
        styleText("dim", "  ↑/↓ move · space select · a all · enter confirm"),
        ...choices.map((choice, index) => {
          const box = checked.has(choice.value) ? styleText("green", "◉") : "◯";
          const row = `${box} ${choice.label}`;
          return index === cursor ? `${styleText("cyan", "❯")} ${row}` : `  ${row}`;
        }),
      ];
      stdout.write(`${lines.join("\n")}\n`);
      drawnLines = lines.length;
    };
    const stop = (): void => {
      stdin.off("keypress", onKey);
      stdin.setRawMode(false);
      stdin.pause();
      stdout.write("\x1b[?25h"); // show the cursor again
    };
    const onKey = (_text: string | undefined, key: { name?: string; ctrl?: boolean }): void => {
      if (key.ctrl && key.name === "c") {
        stop();
        reject(new Cancelled());
        return;
      }
      const current = choices[cursor];
      switch (key.name) {
        case "up":
        case "k":
          cursor = (cursor - 1 + choices.length) % choices.length;
          break;
        case "down":
        case "j":
          cursor = (cursor + 1) % choices.length;
          break;
        case "space":
          if (current && !checked.delete(current.value)) checked.add(current.value);
          break;
        case "a":
          if (checked.size === choices.length) checked.clear();
          else for (const choice of choices) checked.add(choice.value);
          break;
        case "return":
        case "enter": {
          stop();
          const chosen = choices.filter((choice) => checked.has(choice.value));
          erase();
          const summary = chosen.length > 0 ? chosen.map((choice) => choice.label).join(", ") : NO_ADAPTER;
          stdout.write(`${styleText("bold", question)} ${styleText("cyan", summary)}\n`);
          resolve(chosen.map((choice) => choice.value));
          return;
        }
        default:
          return;
      }
      draw();
    };

    emitKeypressEvents(stdin);
    stdin.setRawMode(true);
    stdin.resume();
    stdout.write("\x1b[?25l"); // hide the cursor while the menu is open
    stdin.on("keypress", onKey);
    draw();
  });
}

async function askYesNo(question: string, byDefault = true): Promise<boolean> {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  rl.on("SIGINT", () => rl.close());
  try {
    for (;;) {
      const hint = byDefault ? "[Y/n]" : "[y/N]";
      const answer = (await rl.question(`${question} ${hint}: `)).trim().toLowerCase();
      if (answer === "") return byDefault;
      if (answer === "y" || answer === "yes") return true;
      if (answer === "n" || answer === "no") return false;
    }
  } catch {
    throw new Cancelled();
  } finally {
    rl.close();
  }
}

/** Asks git one thing about the folder. Returns nothing when it is not a git repository. */
function git(targetDir: string, ...args: string[]): string | undefined {
  try {
    return execFileSync("git", args, { cwd: targetDir, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return undefined;
  }
}

/**
 * The lines that keep what was just created out of version control, on this machine only.
 * `.relevo/` goes as a whole, each command by its own file or folder (the first part of the
 * path that starts with "rv-"), and any other file by itself.
 */
function excludeEntries(created: string[], repoPrefix: string): string[] {
  const entries = new Set<string>([`/${repoPrefix}.relevo/`]);
  for (const file of created) {
    const parts = file.split(sep);
    if (parts[0] === ".relevo") continue;
    const command = parts.findIndex((part) => part.startsWith("rv-"));
    if (command === -1) {
      entries.add(`/${repoPrefix}${parts.join("/")}`);
    } else {
      const isFolder = command < parts.length - 1;
      entries.add(`/${repoPrefix}${parts.slice(0, command + 1).join("/")}${isFolder ? "/" : ""}`);
    }
  }
  return [...entries].sort();
}

/** Adds the entries git does not have yet to its local exclude file. Returns how many were added. */
function addToExclude(excludeFile: string, entries: string[]): number {
  const current = existsSync(excludeFile) ? readFileSync(excludeFile, "utf8") : "";
  const present = new Set(current.split(/\r?\n/).map((line) => line.trim()));
  const missing = entries.filter((entry) => !present.has(entry));
  if (missing.length === 0) return 0;
  const header = present.has(EXCLUDE_HEADER) ? "" : `${EXCLUDE_HEADER}\n`;
  const separator = current === "" || current.endsWith("\n") ? "" : "\n";
  mkdirSync(dirname(excludeFile), { recursive: true });
  appendFileSync(excludeFile, `${separator}${header}${missing.join("\n")}\n`);
  return missing.length;
}

/** Turns "--adapter a,b" into a list. "none" means an empty list. Returns the unknown names apart. */
function parseAdapterOption(value: string, available: string[]): { chosen: string[]; unknown: string[] } {
  const names = value
    .split(",")
    .map((name) => name.trim())
    .filter((name) => name !== "" && name !== NO_ADAPTER);
  return {
    chosen: available.filter((name) => names.includes(name)),
    unknown: names.filter((name) => !available.includes(name)),
  };
}

async function init(options: { adapter?: string; yes: boolean; local: boolean }): Promise<number> {
  const targetDir = process.cwd();
  const available = listAdapters();
  const interactive = Boolean(process.stdin.isTTY) && Boolean(process.stdout.isTTY) && !options.yes;
  const notes: string[] = [];

  console.log(`Adding Relevo to ${targetDir}\n`);

  // 1. Decide everything first, so that leaving with Ctrl+C writes nothing.
  let adapters: string[] = [];
  if (options.adapter !== undefined) {
    const { chosen, unknown } = parseAdapterOption(options.adapter, available);
    if (unknown.length > 0) {
      console.error(
        `Unknown adapter: ${unknown.join(", ")}. Available: ${[...available, NO_ADAPTER].join(", ")}.`,
      );
      return 1;
    }
    adapters = chosen;
  } else if (interactive && available.length > 0) {
    adapters = await multiSelect(
      "Which harness adapters do you want to add?",
      available.map((name) => ({ value: name, label: labelOf(name) })),
      available.length === 1 ? available : [],
    );
  } else if (available.length > 0) {
    notes.push(
      `No adapter was added, because none was chosen. Run again with --adapter <${available.join(",")}> to add one.`,
    );
  }

  // Local only: Relevo's files stay out of version control, and nothing the repository
  // already has is edited.
  const excludePath = git(targetDir, "rev-parse", "--git-path", "info/exclude");
  const excludeFile = excludePath === undefined ? undefined : resolve(targetDir, excludePath);
  let local = options.local;
  if (local && excludeFile === undefined) {
    console.error("--local needs a git repository, and this folder is not inside one.");
    return 1;
  }
  if (!local && interactive && excludeFile !== undefined) {
    local = await askYesNo(
      "Keep Relevo out of this repository? Its files stay on this machine and are not committed.",
      false,
    );
  }

  // An instructions file that already exists is never replaced: it only needs one line.
  const existingInstructions = new Set<string>();
  const importsToAdd: { file: string; importLine: string }[] = [];
  for (const name of adapters) {
    const instructions = ADAPTERS[name]?.instructions;
    if (!instructions || existingInstructions.has(instructions.file)) continue;
    const { file, importLine } = instructions;
    const path = join(targetDir, file);
    if (!existsSync(path)) continue;
    existingInstructions.add(file);
    if (importsAgents(path)) {
      notes.push(`Your ${file} already imports AGENTS.md. It was left as it is.`);
      continue;
    }
    if (local) {
      notes.push(
        `Your ${file} belongs to the repository and was left as it is. Relevo is started with its commands, so it works without it.`,
      );
      continue;
    }
    const add =
      options.yes ||
      (interactive &&
        (await askYesNo(
          `${file} already exists. Add the line ${importLine} at the end of it, so it loads Relevo's rules?`,
        )));
    if (add) importsToAdd.push({ file, importLine });
    notes.push(
      add
        ? `Added the line ${importLine} at the end of your ${file}.`
        : `Your ${file} was left as it is. Add the line ${importLine} to it yourself, or Relevo's rules will not be loaded.`,
    );
  }

  // 2. Write.
  const result: CopyResult = { created: [], skipped: [] };
  copyMissing(templateDir, targetDir, result);
  if (result.skipped.includes("AGENTS.md")) {
    notes.unshift(
      "AGENTS.md already existed and was left as it is. Relevo still works, because its commands load its rules. " +
        "What is missing is its short notice: that Relevo runs only when asked, and that locked tests must not be changed. " +
        (local ? "" : `You can copy it from ${join(templateDir, "AGENTS.md")}.`),
    );
  }
  for (const name of adapters) copyMissing(join(adaptersDir, name), targetDir, result);
  if (!existsSync(join(targetDir, VERSION_FILE))) writeFileSync(join(targetDir, VERSION_FILE), `${ownVersion()}\n`);
  for (const { file, importLine } of importsToAdd) appendImport(join(targetDir, file), importLine);
  // An existing instructions file has its own note above; it is not just "skipped".
  result.skipped = result.skipped.filter((file) => !existingInstructions.has(file));

  if (local && excludeFile !== undefined) {
    const prefix = git(targetDir, "rev-parse", "--show-prefix") ?? "";
    const added = addToExclude(excludeFile, excludeEntries(result.created, prefix));
    notes.push(
      `Local only: Relevo's files will not be committed (${added} line${added === 1 ? "" : "s"} added to ${excludePath}). ` +
        "Nobody else who works on this repository gets them.",
    );
  }

  // 3. Report.
  console.log(`\nCreated ${result.created.length} file${result.created.length === 1 ? "" : "s"}.`);
  if (adapters.length > 0) console.log(`Adapters: ${adapters.map(labelOf).join(", ")}.`);
  if (result.skipped.length > 0) {
    console.log(`\nAlready existed, left as they are (${result.skipped.length}):`);
    for (const file of result.skipped) console.log(`  ${file}`);
  }
  for (const note of notes) console.log(`\n${note}`);

  console.log("\nNext: open a context on your strongest model and run");
  if (adapters.length === 0) {
    console.log('  "Read and follow .relevo/framework/commands/pickup.md."');
    console.log("Make sure your harness also reads AGENTS.md at the start of a context.");
  } else if (adapters.length === 1) {
    console.log(`  ${ADAPTERS[adapters[0] ?? ""]?.pickup ?? "/rv-pickup"}`);
  } else {
    for (const name of adapters) {
      console.log(`  ${labelOf(name)}: ${ADAPTERS[name]?.pickup ?? "/rv-pickup"}`);
    }
  }
  return 0;
}

function ownVersion(): string {
  const manifest = JSON.parse(readFileSync(join(packageRoot, "package.json"), "utf8")) as { version: string };
  return manifest.version;
}

/** True when version `a` is newer than `b`. Both are plain "1.2.3" numbers. */
function isNewer(a: string, b: string): boolean {
  const left = a.split(".").map(Number);
  const right = b.split(".").map(Number);
  for (let i = 0; i < 3; i++) {
    const difference = (left[i] ?? 0) - (right[i] ?? 0);
    if (difference !== 0) return difference > 0;
  }
  return false;
}

/** The newest version published on npm, or nothing when npm cannot be reached. */
async function latestOnNpm(): Promise<string | undefined> {
  try {
    const response = await fetch(`https://registry.npmjs.org/${PACKAGE}/latest`, {
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return undefined;
    const body = (await response.json()) as { version?: string };
    return body.version;
  } catch {
    return undefined;
  }
}

/**
 * The version of this command and, inside a project that has Relevo, the version of that
 * project's instructions. The first line is always the bare number, so scripts can read it.
 */
function printVersions(): void {
  const own = ownVersion();
  console.log(own);

  const targetDir = process.cwd();
  if (!existsSync(join(targetDir, ".relevo", "framework"))) return;

  const versionFile = join(targetDir, VERSION_FILE);
  const project = existsSync(versionFile) ? readFileSync(versionFile, "utf8").trim() : undefined;
  console.log(`\nrelevo command:  ${own}`);
  console.log(`this project:    ${project ?? "earlier than 0.3.0 (no version recorded)"}`);
  if (project === undefined || isNewer(own, project)) {
    console.log('\nThis project is behind. Run "relevo update" to bring it up to date.');
  } else if (isNewer(project, own)) {
    console.log(
      `\nThis project is newer than the command on this machine. To update the command: npm install -g ${PACKAGE}@latest`,
    );
  } else {
    console.log("\nThis project is up to date with the command.");
  }
}

interface Changes {
  added: string[];
  changed: string[];
  removed: string[];
}

/** Makes `file` in the project equal to the one that ships with this version. */
function bringUpToDate(sourceDir: string, targetDir: string, file: string, changes: Changes): void {
  const source = join(sourceDir, file);
  const target = join(targetDir, file);
  const wanted = existsSync(source)
    ? readFileSync(source)
    : Buffer.from(bundledUnder(sourceDir).get(file) ?? "");
  if (!existsSync(target)) {
    changes.added.push(file);
  } else if (readFileSync(target).equals(wanted)) {
    return;
  } else {
    changes.changed.push(file);
  }
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, wanted);
}

async function update(): Promise<number> {
  const targetDir = process.cwd();
  const frameworkDir = join(targetDir, ".relevo", "framework");
  if (!existsSync(frameworkDir)) {
    console.error('Relevo is not installed in this folder. Run "relevo init" first.');
    return 1;
  }

  // 1. Is there a newer Relevo than the one on this machine? Then let that one do the update.
  const own = ownVersion();
  if (process.env.RELEVO_UPDATING !== "1") {
    const latest = await latestOnNpm();
    if (latest === undefined) {
      console.log(`Could not reach npm to look for a newer version. Using ${own}, the one on this machine.\n`);
    } else if (isNewer(latest, own)) {
      console.log(`Relevo ${latest} is available; this machine has ${own}. Downloading it...\n`);
      const child = spawnSync("npx", ["--yes", `${PACKAGE}@${latest}`, "update"], {
        cwd: targetDir,
        stdio: "inherit",
        env: { ...process.env, RELEVO_UPDATING: "1" },
        shell: process.platform === "win32",
      });
      if (child.status === 0) {
        console.log(
          `\nThe relevo command on this machine is still ${own}. To update it too: npm install -g ${PACKAGE}@latest`,
        );
        return 0;
      }
      console.log(`\nCould not run Relevo ${latest}. Using ${own}, the one on this machine.\n`);
    }
  }

  // 2. Replace Relevo's own files. Nothing the project produced is among them.
  const versionFile = join(targetDir, VERSION_FILE);
  const before = existsSync(versionFile) ? readFileSync(versionFile, "utf8").trim() : undefined;
  const changes: Changes = { added: [], changed: [], removed: [] };
  const notes: string[] = [];

  const frameworkPrefix = join(".relevo", "framework") + sep;
  const shipped = installableFiles(templateDir);
  const frameworkFiles = shipped.filter((file) => file.startsWith(frameworkPrefix));
  for (const file of frameworkFiles) bringUpToDate(templateDir, targetDir, file, changes);
  for (const file of listFiles(frameworkDir)) {
    const relativeFile = join(".relevo", "framework", file);
    if (relativeFile === VERSION_FILE || frameworkFiles.includes(relativeFile)) continue;
    rmSync(join(targetDir, relativeFile));
    changes.removed.push(relativeFile);
  }

  // Files of .relevo/ outside framework/ that ship with Relevo (its .gitignore): only if missing.
  for (const file of shipped) {
    if (file === "AGENTS.md" || file.startsWith(frameworkPrefix)) continue;
    if (!existsSync(join(targetDir, file))) bringUpToDate(templateDir, targetDir, file, changes);
  }

  // AGENTS.md: only when it is Relevo's. One that belongs to the project is left alone.
  const agentsFile = join(targetDir, "AGENTS.md");
  if (existsSync(agentsFile)) {
    const firstLine = readFileSync(agentsFile, "utf8").split(/\r?\n/, 1)[0]?.trim();
    if (firstLine === "# Relevo") bringUpToDate(templateDir, targetDir, "AGENTS.md", changes);
    else notes.push("AGENTS.md is the project's own, not Relevo's, and was left as it is.");
  }

  // Adapters: only the ones this project already has, and only their commands.
  const updatedAdapters: string[] = [];
  for (const name of listAdapters()) {
    const adapterDir = join(adaptersDir, name);
    const commands = installableFiles(adapterDir).filter((file) =>
      file.split(sep).some((part) => part.startsWith("rv-")),
    );
    if (!commands.some((file) => existsSync(join(targetDir, file)))) continue;
    updatedAdapters.push(name);
    for (const file of commands) bringUpToDate(adapterDir, targetDir, file, changes);
  }

  writeFileSync(versionFile, `${own}\n`);

  // 3. Report.
  const total = changes.added.length + changes.changed.length + changes.removed.length;
  if (total === 0) {
    if (before === own) {
      console.log(`Relevo is up to date in this folder: version ${own}. Nothing to change.`);
    } else {
      console.log(
        `The instructions did not change between ${before ?? "the earlier version"} and ${own}, so no file was replaced. ` +
          `This folder is now marked as version ${own}.`,
      );
    }
    for (const note of notes) console.log(`\n${note}`);
    return 0;
  }

  console.log(`Updated Relevo in ${targetDir}: ${before ?? "an earlier version"} -> ${own}`);
  const list = (title: string, files: string[]): void => {
    if (files.length === 0) return;
    console.log(`\n${title} (${files.length}):`);
    for (const file of files) console.log(`  ${file}`);
  };
  list("Changed", changes.changed);
  list("Added", changes.added);
  list("Removed", changes.removed);
  if (updatedAdapters.length > 0) console.log(`\nAdapters checked: ${updatedAdapters.map(labelOf).join(", ")}.`);
  for (const note of notes) console.log(`\n${note}`);
  console.log("\nWhat the project produced (state.md, project/, design/, specs/, local.md) was not touched.");
  console.log("Open a new context for the new instructions to take effect.");
  return 0;
}

function status(open: boolean): number {
  const targetDir = process.cwd();
  if (!existsSync(join(targetDir, ".relevo", "state.md"))) {
    console.error(
      existsSync(join(targetDir, ".relevo"))
        ? "This project has no .relevo/state.md yet. Run /rv-pickup in your AI tool first: it creates it."
        : 'Relevo is not installed in this folder. Run "relevo init" first.',
    );
    return 1;
  }
  const { file, panel } = buildPanel(targetDir, join(packageRoot, "assets", "panel.html"));
  const closed = panel.specs.filter((spec) => spec.status === "closed").length;
  console.log(`Panel written: ${file}`);
  console.log(
    `${panel.specs.length} spec${panel.specs.length === 1 ? "" : "s"} (${closed} closed), ` +
      `${panel.milestones.length} milestone${panel.milestones.length === 1 ? "" : "s"}, ` +
      `${panel.decisions.length} decision${panel.decisions.length === 1 ? "" : "s"}.`,
  );
  if (panel.warnings.length > 0) {
    console.log("\nCould not read everything:");
    const sentences: Record<string, string> = {
      noStages: 'state.md: the table under "Project phase" could not be read.',
      notInState: "is in the roadmap but not in the table of state.md, so it shows as pending.",
      notInRoadmap: "is in state.md but not in the roadmap.",
    };
    for (const warning of panel.warnings) console.log(`  ${`${warning.id} ${sentences[warning.code] ?? warning.code}`.trim()}`);
  }
  if (open) {
    const opener = process.platform === "darwin" ? "open" : process.platform === "win32" ? "cmd" : "xdg-open";
    const args = process.platform === "win32" ? ["/c", "start", "", file] : [file];
    spawnSync(opener, args, { stdio: "ignore" });
  } else {
    console.log("\nOpen it in a browser, or run this again with --open.");
  }
  return 0;
}

async function main(): Promise<number> {
  let parsed;
  try {
    parsed = parseArgs({
      allowPositionals: true,
      options: {
        adapter: { type: "string" },
        yes: { type: "boolean", short: "y", default: false },
        local: { type: "boolean", default: false },
        open: { type: "boolean", default: false },
        help: { type: "boolean", short: "h", default: false },
        version: { type: "boolean", short: "v", default: false },
      },
    });
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    console.error('Run "relevo --help" to see the options.');
    return 1;
  }

  const { values, positionals } = parsed;
  const command = positionals[0];

  if (values.version) {
    printVersions();
    return 0;
  }
  if (values.help || command === undefined) {
    console.log(HELP);
    return 0;
  }
  if (!["init", "update", "status"].includes(command) || positionals.length > 1) {
    console.error(`Unknown command "${positionals.join(" ")}". The commands are "init", "update" and "status".`);
    return 1;
  }
  if (command === "update") return update();
  if (command === "status") return status(values.open);

  try {
    return await init({ adapter: values.adapter, yes: values.yes, local: values.local });
  } catch (error) {
    if (error instanceof Cancelled) {
      console.log("\nCancelled. Nothing was written.");
      return 130;
    }
    throw error;
  }
}

process.exitCode = await main();
