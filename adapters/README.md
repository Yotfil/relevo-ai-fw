# Adapters

Relevo's instructions are plain markdown and work in any harness. An adapter is the small, harness-specific part: it makes `/rv-pickup` and `/rv-handoff` exist as commands, and makes sure the harness loads `AGENTS.md`.

An adapter holds no rules. Each command is a few lines that point to the real instructions in `.relevo/framework/commands/`. If an adapter and the instructions ever disagree, the instructions win.

## Available

| Harness | Folder | What it adds | You type |
|---|---|---|---|
| Claude Code | `claude-code/` | three skills in `.claude/skills/`, and a `CLAUDE.md` that imports `AGENTS.md` | `/rv-pickup` |
| Codex CLI | `codex/` | three skills in `.agents/skills/`, each with an `agents/openai.yaml` so only you start it | `$rv-pickup` |
| Cursor | `cursor/` | three skills in `.cursor/skills/` | `/rv-pickup` |
| Gemini CLI | `gemini-cli/` | three commands in `.gemini/commands/`, and a `GEMINI.md` that imports `AGENTS.md` | `/rv-pickup` |
| Kiro | `kiro/` | three manual steering files in `.kiro/steering/` | `/rv-pickup` or `#rv-pickup` |

Codex CLI, Cursor and Kiro read `AGENTS.md` by themselves, so their adapters add no instructions file.

**Only the Claude Code adapter was written by someone who uses that harness.** The other four were written on 2026-12-09 from each harness's official documentation and have not been run in the real product. Known doubts:

- **Codex CLI.** A project cannot define a slash command: the commands are skills, called with `$`. No way of passing arguments is documented, so each skill tells the agent to take the rest of your message.
- **Cursor.** Its documentation now redirects to pages for a product called "Grok Build", which keep the `.cursor/` paths. Its new terminal tool documents `.grok/skills/` for a project, and whether it also reads `.cursor/skills/` is unclear. Cursor also reads `.agents/skills/`, so with the Codex adapter installed too each command may show up twice.
- **Gemini CLI.** `AGENTS.md` is not read by default; the adapter imports it from `GEMINI.md` with `@./AGENTS.md`.
- **Kiro.** That the file name becomes the command name, and that text typed after it reaches the agent, is implied by the documentation but not stated. Manual steering files do not load in older versions of the Kiro CLI. A custom agent may not load `AGENTS.md`.

## Without an adapter

Nothing is lost. Ask the AI in plain words:

- to enter: "Read and follow `.relevo/framework/commands/pickup.md`."
- to leave: "Read and follow `.relevo/framework/commands/handoff.md`."

`AGENTS.md` is only a short notice (Relevo runs only when asked, and locked tests are not changed), so nothing breaks if the harness does not read it: the pickup loads the rules itself.

## Writing one for another harness

1. Find out, in that harness's own documentation, how a project defines a custom command and which file it loads as project instructions.
2. Create three commands: `rv-pickup`, `rv-handoff` and `rv-status`. Each only says: read the matching file in `.relevo/framework/commands/` (`pickup.md`, `handoff.md`, `status.md`) and follow it, and passes along whatever the user typed after the command.
3. If the harness does not load `AGENTS.md` by itself, add whatever file it does load, with a line that imports or points to `AGENTS.md`.
4. Put it in a folder here, laid out so that copying the folder's contents into a project root installs it.
