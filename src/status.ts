/**
 * Builds the user's panel, `.relevo/status.html`, from the project's own files.
 * Nothing here is written by an AI and nothing is estimated: every value comes
 * from a file, and what cannot be read is reported as such.
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Spec {
  id: string;
  /** Status in state.md: pending, open or closed. */
  status: string;
  /** The finer step of an open spec, from the header of its spec.md. */
  step: string;
  kind: string;
  level: string;
  depends: string[];
  goal: string;
  defined: boolean;
  tasksDone: number;
  tasksTotal: number;
  criteria: number;
  testsLocked: string;
  open: string[];
  findings: string[];
  clarifications: string[];
}

interface Panel {
  generated: string;
  lang: string;
  project: { name: string; startedAs: string; level: string; updated: string };
  next: string;
  stages: { name: string; status: string }[];
  roadmap: { exists: boolean; status: string };
  milestones: { title: string; specs: string[] }[];
  unplaced: string[];
  specs: Spec[];
  decisions: { title: string; status: string; date: string }[];
  product: { exists: boolean; status: string; openNotes: string[]; openDoubts: string[] };
  backlog: {
    pending: { date: string; from: string; item: string }[];
    debt: { date: string; from: string; item: string }[];
  };
  /** What could not be read, as a code the page turns into a sentence in the user's language. */
  warnings: { code: string; id: string }[];
}

function read(file: string): string | undefined {
  if (!existsSync(file)) return undefined;
  // Comments in the templates are instructions for whoever fills them in, not content.
  return readFileSync(file, "utf8").replace(/<!--[\s\S]*?-->/g, "");
}

/** A value still holding the template's placeholder ("<date>") counts as empty. */
function clean(value: string | undefined): string {
  const text = (value ?? "").replace(/`/g, "").trim();
  return /^<[^>]*>$/.test(text) || /^<[^>]*>\s*<[^>]*>$/.test(text) ? "" : text;
}

/** The "- Key: value" lines of a document, with keys in lower case. */
function fields(text: string): Map<string, string> {
  const found = new Map<string, string>();
  for (const line of text.split(/\r?\n/)) {
    const match = /^\s*-\s+([A-Za-z][A-Za-z ]*?):\s*(.*)$/.exec(line);
    if (match?.[1] !== undefined && !found.has(match[1].toLowerCase())) {
      found.set(match[1].toLowerCase(), clean(match[2]));
    }
  }
  return found;
}

/** The body under a heading of the given level, up to the next heading of that level or above. */
function section(text: string, title: string, level = 2): string {
  const lines = text.split(/\r?\n/);
  const start = lines.findIndex((line) => {
    const match = /^(#+)\s+(.*)$/.exec(line);
    return match?.[1]?.length === level && match[2]?.trim().toLowerCase() === title.toLowerCase();
  });
  if (start === -1) return "";
  const body: string[] = [];
  for (const line of lines.slice(start + 1)) {
    const match = /^(#+)\s/.exec(line);
    if (match?.[1] !== undefined && match[1].length <= level) break;
    body.push(line);
  }
  return body.join("\n");
}

/** The rows of the first table in a text, keyed by its headers in lower case. */
function table(text: string): Record<string, string>[] {
  const rows = text
    .split(/\r?\n/)
    .filter((line) => line.trim().startsWith("|"))
    .map((line) => line.trim().replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim()));
  const header = rows[0];
  if (header === undefined) return [];
  return rows
    .slice(1)
    .filter((cells) => !cells.every((cell) => /^:?-+:?$/.test(cell)))
    .map((cells) => {
      const row: Record<string, string> = {};
      header.forEach((name, index) => (row[name.toLowerCase()] = clean(cells[index])));
      return row;
    })
    .filter((row) => Object.values(row).some((value) => value !== ""));
}

/** The items of a bulleted or numbered list, and loose lines when there is no list. */
function items(text: string): string[] {
  const lines = text.split(/\r?\n/).map((line) => line.trim()).filter((line) => line !== "");
  const bullets = lines.filter((line) => /^([-*]|\d+\.)\s+/.test(line));
  return (bullets.length > 0 ? bullets : lines)
    .map((line) => clean(line.replace(/^([-*]|\d+\.)\s+/, "").replace(/^\[[ xX]\]\s*/, "")))
    .filter((line) => line !== "" && !/^(none|nothing|ninguna|ninguno|nada)\.?$/i.test(line));
}

/** "001, 002" or "none" as a list of the spec ids those numbers belong to. */
function dependencies(value: string, ids: string[]): string[] {
  if (value === "" || /^(none|ninguna|ninguno|-)$/i.test(value)) return [];
  return value
    .split(/[,;]|\s+and\s+|\s+y\s+/)
    .map((part) => part.trim())
    .filter((part) => part !== "")
    .map((part) => ids.find((id) => id === part || id.startsWith(`${part}-`) || id.split("-")[0] === part) ?? part);
}

function language(value: string): string {
  return /^(es|esp|spanish|castellano)/i.test(value.trim()) ? "es" : "en";
}

function readSpec(relevoDir: string, spec: Spec): void {
  const dir = join(relevoDir, "specs", spec.id);
  const text = read(join(dir, "spec.md"));
  if (text === undefined) return;
  spec.defined = true;

  const header = fields(text.split(/^##\s/m)[0] ?? "");
  spec.step = header.get("status") ?? "";
  spec.kind = header.get("kind") ?? "";
  spec.level = (header.get("level") ?? spec.level).split(/\s+[—-]\s+/)[0] ?? spec.level;
  spec.testsLocked = header.get("tests locked") ?? "";
  if (/^(not yet|not applicable)/i.test(spec.testsLocked)) spec.testsLocked = "";
  if (spec.goal === "") spec.goal = items(section(text, "Goal")).join(" ");
  spec.criteria = (section(text, "Acceptance criteria").match(/^\s*\d+\.\s+\S/gm) ?? []).length;
  spec.clarifications = items(section(text, "Clarifications"));

  // At the light level the plan and the memory are sections of spec.md.
  const plan = read(join(dir, "plan.md"));
  const tasks = plan === undefined ? section(text, "Plan") : section(plan, "Tasks");
  spec.tasksTotal = (tasks.match(/^\s*-\s+\[[ xX]\]/gm) ?? []).length;
  spec.tasksDone = (tasks.match(/^\s*-\s+\[[xX]\]/gm) ?? []).length;

  const memory = read(join(dir, "memory.md")) ?? section(text, "Memory");
  const now = section(memory, "Now", memory === section(text, "Memory") ? 3 : 2) || memory;
  const lines = now.split(/\r?\n/);
  const at = lines.findIndex((line) => /^\s*-\s+Open questions:/i.test(line));
  if (at !== -1) {
    const first = clean((lines[at] ?? "").replace(/^\s*-\s+Open questions:/i, ""));
    const nested: string[] = [];
    for (const line of lines.slice(at + 1)) {
      if (!/^\s{2,}[-*]\s+/.test(line)) break;
      nested.push(line);
    }
    spec.open = items([first, ...nested].join("\n"));
  }
  spec.findings = table(section(memory, "Review findings"))
    .filter((row) => (row["finding"] ?? "") !== "" && (row["outcome"] ?? "") === "")
    .map((row) => row["finding"] ?? "");
}

export function collect(projectDir: string): Panel {
  const relevoDir = join(projectDir, ".relevo");
  const warnings: Panel["warnings"] = [];
  const state = read(join(relevoDir, "state.md"));
  if (state === undefined) throw new Error("no state");
  const head = fields(state.split(/^##\s/m)[0] ?? "");

  const stages = table(section(state, "Project phase")).map((row) => ({
    name: row["stage"] ?? "",
    status: row["status"] ?? "",
  }));
  if (stages.length === 0) warnings.push({ code: "noStages", id: "" });

  const stateRows = table(section(state, "Specs")).filter((row) => (row["spec"] ?? "") !== "");
  const ids = stateRows.map((row) => row["spec"] ?? "");
  const specs = new Map<string, Spec>();
  const blank = (id: string): Spec => ({
    id, status: "pending", step: "", kind: "", level: "", depends: [], goal: "", defined: false,
    tasksDone: 0, tasksTotal: 0, criteria: 0, testsLocked: "", open: [], findings: [], clarifications: [],
  });
  for (const row of stateRows) {
    const spec = blank(row["spec"] ?? "");
    spec.status = row["status"] ?? "pending";
    spec.level = row["level"] ?? "";
    spec.depends = dependencies(row["depends on"] ?? "", ids);
    specs.set(spec.id, spec);
  }

  // The roadmap: milestones as "###" headings, each with a table of specs.
  const milestones: Panel["milestones"] = [];
  const unplaced: string[] = [];
  const roadmapText = read(join(relevoDir, "project", "roadmap.md"));
  const roadmap = { exists: roadmapText !== undefined, status: "" };
  const place = (row: Record<string, string>, into: string[]): void => {
    const id = row["spec"] ?? "";
    if (id === "") return;
    let spec = specs.get(id);
    if (spec === undefined) {
      spec = blank(id);
      specs.set(id, spec);
      warnings.push({ code: "notInState", id });
    }
    spec.goal = row["goal"] ?? "";
    if (spec.depends.length === 0) spec.depends = dependencies(row["depends on"] ?? "", [...specs.keys()]);
    into.push(id);
  };
  if (roadmapText !== undefined) {
    roadmap.status = fields(roadmapText.split(/^##\s/m)[0] ?? "").get("status") ?? "";
    const body = section(roadmapText, "Milestones");
    for (const block of body.split(/^###\s+/m).slice(1)) {
      const title = clean(block.split(/\r?\n/, 1)[0]);
      if (title === "") continue;
      const list: string[] = [];
      for (const row of table(block)) place(row, list);
      milestones.push({ title, specs: list });
    }
    for (const row of table(section(roadmapText, "Not placed yet"))) place(row, unplaced);
  }
  for (const id of specs.keys()) {
    if (!unplaced.includes(id) && !milestones.some((milestone) => milestone.specs.includes(id))) {
      unplaced.push(id);
      if (roadmapText !== undefined) warnings.push({ code: "notInRoadmap", id });
    }
  }

  for (const spec of specs.values()) readSpec(relevoDir, spec);

  const decisionsDir = join(relevoDir, "project", "decisions");
  const decisions = !existsSync(decisionsDir)
    ? []
    : readdirSync(decisionsDir)
        .filter((file) => file.endsWith(".md"))
        .sort()
        .map((file) => {
          const text = read(join(decisionsDir, file)) ?? "";
          const info = fields(text);
          return {
            title: clean(/^#\s+(.*)$/m.exec(text)?.[1]) || file.replace(/\.md$/, ""),
            status: info.get("status") ?? "",
            date: info.get("date") ?? "",
          };
        });

  const productText = read(join(relevoDir, "project", "product.md"));
  const product = {
    exists: productText !== undefined,
    status: productText === undefined ? "" : (fields(productText.split(/^##\s/m)[0] ?? "").get("status") ?? ""),
    openNotes: productText === undefined ? [] : items(section(productText, "Open")),
    openDoubts: productText === undefined ? [] : items(section(productText, "Open doubts")),
  };

  const backlogText = read(join(relevoDir, "project", "backlog.md")) ?? "";
  const backlogRows = (title: string, origin: string): Panel["backlog"]["pending"] =>
    table(section(backlogText, title))
      .filter((row) => (row["item"] ?? "") !== "")
      .map((row) => ({ date: row["date"] ?? "", from: row[origin] ?? "", item: row["item"] ?? "" }));

  return {
    generated: new Date().toISOString().slice(0, 16).replace("T", " "),
    lang: language(head.get("language of result documents") ?? ""),
    project: {
      name: head.get("project") ?? "",
      startedAs: head.get("started as") ?? "",
      level: head.get("level") ?? "",
      updated: head.get("updated") ?? "",
    },
    next: items(section(state, "Next")).join(" "),
    stages,
    roadmap,
    milestones,
    unplaced,
    specs: [...specs.values()],
    decisions,
    product,
    backlog: { pending: backlogRows("Pending", "from"), debt: backlogRows("Debt", "spec") },
    warnings,
  };
}

/** Writes the panel and returns its path and what it found. */
export function buildPanel(projectDir: string, templateFile: string): { file: string; panel: Panel } {
  const panel = collect(projectDir);
  // "<" is written as an escape so nothing in the project's files can close the data block.
  const data = JSON.stringify(panel).replace(/</g, "\\u003c");
  const page = readFileSync(templateFile, "utf8").replace("__RELEVO_DATA__", () => data);
  const file = join(projectDir, ".relevo", "status.html");
  writeFileSync(file, page);
  return { file, panel };
}
