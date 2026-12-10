# Relevo

A way of building a complete application with AI, in stages, handing the work from one context to the next.

*Relevo* is Spanish for relay: the handoff between runners. That handoff is the heart of it. A strong model thinks, a cheaper model builds, and every context starts clean and reads what the previous one left written.

**Status: v0.1, still being tried.** Everything here is a hypothesis and is expected to change. See [Trying it](#trying-it).

## Contents

- [What it gives you](#what-it-gives-you)
- [Quick start](#quick-start)
- [The idea](#the-idea)
- [The two commands](#the-two-commands)
- [A project from start to finish](#a-project-from-start-to-finish)
- [Levels](#levels)
- [Models](#models)
- [Locked tests](#locked-tests)
- [What is in the folder](#what-is-in-the-folder)
- [The `relevo` command](#the-relevo-command)
- [Harnesses](#harnesses)
- [Updating](#updating)
- [Trying it](#trying-it)

## What it gives you

- **A global roadmap.** The product is closed first, then split into small specs.
- **A handoff that keeps the thread.** Two commands move the work between contexts and models without losing what was decided.
- **The right model for each job.** Planning and review on your strongest model, implementation on a cheaper one.
- **A design stage with strict criteria.** Usability, accessibility and the reason to come back are settled before the first screen is built.
- **Locked tests.** Once you approve a spec's acceptance tests, the AI cannot change them to make them pass.
- **Levels.** Light for small things, strict for what matters. You choose, per project and per spec.
- **No lock-in.** Plain markdown. It names no tool, no model and no technology.

## Quick start

You need Node 20.12 or later, and an AI coding tool (a "harness") such as Claude Code.

**1. Add Relevo to your project.** In the project's root folder:

```
npx @yotfil/relevo-ai init
```

A menu asks which harness adapters to add. Move with the arrow keys, check with space, confirm with enter.

**2. Open your harness on your strongest model and run:**

```
/rv-pickup
```

It sees that the project is new and asks four things: which model you use for planning, which for implementing, the level of the project, and the language of the documents. Then it starts the first stage, Explore, and you tell it your idea.

**3. When the AI says the step is done, run:**

```
/rv-handoff
```

It writes down what happened and prints which model to open next.

**4. Open a new context on that model and run `/rv-pickup` again.** Repeat until the application is built.

That loop is all there is to remember: every context starts with `/rv-pickup` and ends with `/rv-handoff`.

## The idea

An AI context forgets everything when it ends, gets worse as it fills up, and costs more the stronger the model is. Relevo is built around those three facts.

- **Every context starts clean.** It knows nothing about the project except what is written in its files. So the files are the project's memory, and the conversation is disposable.
- **Each context does one step.** One stage of the project, or one step of one spec. Then it hands off.
- **Each step has a role, and each role has a tier.**

| Role | Tier | Does |
|---|---|---|
| Planner | strong | explores the idea, closes the product, designs, decides the architecture, defines each spec and its tests |
| Implementer | mid | writes the code until the tests pass |
| Reviewer | strong | checks the result in a clean context, without the implementer's assumptions |

The strong model is used where a mistake is expensive (deciding what to build and checking that it was built). The cheaper model does the bulk of the work, inside limits the strong one set.

You switch context and model by hand. Relevo has no orchestrator and runs no agents for you: it tells you what to open next, and you open it.

## The two commands

### `/rv-pickup`: the way in

Run it at the start of every context. It does this, in order:

1. **Reads the index**, `.relevo/state.md`: one page that says where the project is.
2. **Finds the step** that comes next. If several are possible (review spec 3, or define spec 4), it lists them and you choose. You can also name one: `/rv-pickup grill`, `/rv-pickup spec 4`.
3. **Finds the role and the tier** that step needs.
4. **Checks the model** before reading anything else. If it is not the one the step expects, it says so in its first line and waits, so you do not spend tokens on the wrong model.
5. **Reads only the files that step needs**: one role file, one stage file, and what they name.
6. **Checks reality.** It compares what is written with what is actually there: the status of the documents, the state of the repository, the tests.
7. **Summarizes in three lines and waits** for your yes.

### `/rv-handoff`: the way out

Run it when the AI tells you the step is finished, when it is blocked, when the context is getting long, or when you want to stop. It:

1. Works out why the context is stopping, which decides who receives the work.
2. Leaves the work in a state another context can take.
3. Writes the memory: what was done, what was decided and why, what comes next.
4. Updates the index if a stage or a spec changed status.
5. Prints the signal and stops:

```
── RELEVO ──────────────────────────────
Reason:  the spec is defined and its tests are approved
From:    planner
To:      implementer · mid tier · <your model for that tier>
Next:    implement task 1 of spec 003
Start:   open a new context on that model and run /rv-pickup spec 3
────────────────────────────────────────
```

After the signal that context is finished. Further work goes to the new one.

## A project from start to finish

### Once per project, on your strongest model

| Stage | What happens | What it leaves |
|---|---|---|
| Explore | You bring the idea. The AI researches, gives its opinion and proposes alternatives. It ends when you say the idea is stable. | a product draft |
| Grill | The AI questions the draft in rounds until nothing is left to guesswork. It can sharpen the idea, not change it. | the product closed (one page), and the list of specs |
| Design | A short brief, three clearly different directions as disposable prototypes, one chosen and refined. Skipped if the project has no visual interface. | design tokens and a usage guide |
| Architecture | Only the decisions that would be expensive to change later, and the technical choices Relevo leaves to each project. | a map of the system and its decision records |

Each stage runs in its own clean context.

**Question rounds.** In Grill, Design and Architecture the AI asks every question it can ask at once, each with its recommended answer, worded so that "yes" accepts it:

```
Q1 - Who is the first user: the reader, or the person who writes the stories?

Proposal: The reader. The draft describes only reading sessions, so writing tools can wait.

---

Q2 - Does a decision ever lead to a dead end?

Proposal: No. Every path reaches an ending, so no session is wasted.
```

Your answers unlock the next round. The stage ends when no question is left open, and you confirm.

**The design stage** is the strictest. It is judged on nine criteria: useful, intuitive, feedback and control, accessible, time to value, a reason to return, desirable, trustworthy, and context of use. Accessibility has two modes, `base` (a minimum that costs no creativity) and `full` (WCAG 2.2 level AA as a gate); you choose in the first round.

### Then, for each spec

A spec is a small piece of the product that fits in one implementer context. The first one, spec 000, is a skeleton that crosses every layer of the project end to end.

```
/rv-pickup  [strong]  Define: criteria, contract, plan and acceptance tests.
                      You approve the tests, and they are locked.
/rv-handoff
/rv-pickup  [mid]     Implement until the locked tests pass.
/rv-handoff
/rv-pickup  [strong]  Review, one round, reading only the spec and what changed.
                        no bugs  -> the reviewer closes the spec right there
                        bugs     -> /rv-handoff -> [mid] fixes them and closes
/rv-handoff
```

Two strong-model contexts per spec: one to define, one to review.

**When the implementer is blocked.** It stops instead of guessing when a criterion can be read two ways, an architecture decision is missing, it would have to touch something out of scope, it failed twice at the same thing, or the spec contradicts the code. You hand off, a strong-model context resolves only that doubt and writes it down, and you hand back.

**What the review does.** The reviewer reads the spec and the code, never the implementer's conversation, so it does not inherit its assumptions. A finding that breaks an acceptance criterion is a bug and goes back to the implementer. A case the spec does not cover is your call: a new locked test, or the backlog.

**Closing a spec** is a checklist run by whoever finishes its last step: tests pass, every criterion is met, the map of the system and the design files are current, decisions are recorded, and the debt this spec left is written down. When the debt list gets heavy, the AI suggests a cleanup session. You can skip it.

**Two things at once.** Each spec has its own memory, so one context can implement a spec while another defines the next.

## Levels

| | light | standard | strict |
|---|---|---|---|
| Explore and Grill | one context | two contexts | two contexts |
| Spec definition | short plan with criteria | full spec | full spec plus decision records |
| Tests | free | acceptance tests, locked | locked, enforced automatically |
| Review | none | one review against the criteria | review plus an attempt to break it |
| Who closes a spec | the implementer | the reviewer, or the implementer after fixing bugs | same as standard |

The level is chosen for the project. A spec can declare its own: a light project can run one spec at strict because you want that one checked properly. Raising a level is free; lowering one needs your confirmation.

At every level you keep the product document, acceptance criteria (even three lines) and the handoff with its memory.

## Models

Relevo speaks in tiers, not model names: **strong** for planning and review, **mid** for implementing. Which model each tier is depends on your tools and subscription, and is stored on your machine in `.relevo/local.md`:

```
strong: <your strongest model>
mid: <a capable, cheaper model>
```

When a better model ships, you change one line and no rule. The file is personal: it stays out of version control, and each person who opens the project has their own.

`/rv-pickup` asks for your two models when the project starts. From then on every pickup checks the model before reading anything else: if your harness tells the agent which model it is and it is not the one the step expects, it says so in its first line, before spending your tokens. If the harness does not say, the agent tells you it cannot check and you confirm. It is a warning, not a lock: you can always go on.

## Locked tests

At the standard and strict levels, a spec's acceptance tests are written before the code and locked once you approve them. The implementer cannot modify, skip, weaken or delete them to make them pass.

A test is locked only if it maps to an acceptance criterion, goes through the public interface, verifies an outcome rather than an internal step, and gives the same result every time. Everything else (the implementer's own unit tests, snapshots, checks of internals) stays free.

If a locked test looks wrong, the implementer stops and escalates: the planner proposes the change and you approve it. The feature may really have changed, and then the test deserves to change. What may not happen is a test changing quietly.

## What is in the folder

```
AGENTS.md          the rules every context follows
.relevo/
  framework/       instructions. Same in every project. You do not edit them.
    commands/      pickup, handoff
    roles/         planner, implementer, reviewer
    stages/        explore, grill, design, architecture, define, implement, review, close
    templates/     the starting shape of every document below
  state.md         the index: where the project is and what comes next
  project/         product.md, architecture.md, decisions/, models.md, backlog.md
  design/          prototypes/, tokens.md, guide.md
  specs/           one folder per spec: spec.md, plan.md, memory.md
  local.md         which concrete model each tier is, for you. Never shared.
```

`relevo init` creates `AGENTS.md` and `.relevo/framework/`. Everything else is created by the work itself, starting with the first `/rv-pickup`.

Your code and tests live in your project, wherever its architecture says. They do not live in `.relevo/`.

Relevo names no technology. Formats, tools, the folder layout of your code and the automatic checks are decided in each project's Architecture stage.

## The `relevo` command

```
relevo init [options]
```

Adds Relevo to the current folder. It copies the framework, asks which harness adapters to add, and tells you what to type next.

| Option | What it does |
|---|---|
| `--adapter <names>` | Adds these adapters without showing the menu. Several are separated by commas: `--adapter claude-code,cursor`. Use `none` for no adapter. |
| `-y`, `--yes` | Asks nothing. Adds no adapter unless `--adapter` is given. |
| `-h`, `--help` | Shows the help. |
| `-v`, `--version` | Shows the version. |

What it never does:

- **It never overwrites a file that already exists.** Running it twice changes nothing; it lists what it left alone.
- **It never replaces your `CLAUDE.md` or `GEMINI.md`.** If one exists, it offers to add one line to it that loads Relevo's rules.
- **It writes nothing if you leave with Ctrl+C.** Every question is asked before the first file is created.

Run it without installing, with `npx @yotfil/relevo-ai init`, or install it once with `npm install -g @yotfil/relevo-ai` and use `relevo init` in any project.

## Harnesses

Relevo's instructions are plain markdown and work in any harness. An adapter is the small harness-specific part: it makes the two commands exist and makes sure the harness loads `AGENTS.md`.

| Harness | `--adapter` name | You type | Tried in the real product |
|---|---|---|---|
| Claude Code | `claude-code` | `/rv-pickup`, `/rv-handoff` | yes |
| Codex CLI | `codex` | `$rv-pickup`, `$rv-handoff` | not yet |
| Cursor | `cursor` | `/rv-pickup`, `/rv-handoff` | not yet |
| Gemini CLI | `gemini-cli` | `/rv-pickup`, `/rv-handoff` | not yet |
| Kiro | `kiro` | `/rv-pickup` or `#rv-pickup` | not yet |

The four marked "not yet" were written from each harness's official documentation. What is known and what is in doubt for each is in [`adapters/README.md`](adapters/README.md).

**No adapter for your harness?** Nothing is lost. Ask the AI in plain words:

- to enter: "Read and follow `.relevo/framework/commands/pickup.md`."
- to leave: "Read and follow `.relevo/framework/commands/handoff.md`."

And make sure the harness reads `AGENTS.md` at the start of a context.

## Updating

To update Relevo in a project that already has it, replace two things with the ones from the newer version: the folder `.relevo/framework/` and the file `AGENTS.md`. Nothing your project produced lives there, so nothing of yours is lost.

`relevo init` does not do this, because it never overwrites. The simplest way today is to run `npx @yotfil/relevo-ai@latest init` in an empty folder and copy those two from it.

## Trying it

This version exists to be tried and corrected. While you use it:

- When a rule gets in the way, is unclear, or is missing, the AI notes it under "Relevo itself" in `.relevo/project/backlog.md`. Add your own notes there too.
- Watch for the two failure modes of escalation: the implementer stopping too often, and the implementer guessing when it should have stopped.
- Watch which lines of the stage files never produce a useful question. They are candidates to delete.

That list, after one small real project, decides what v0.2 looks like. If you are trying Relevo for someone else, send them that list.

## Not here yet

- Commands other than `init`. On purpose: only after the method has been tried.
- A command that updates Relevo in a project that already has it.
- Adapters that have been run in their harness, apart from Claude Code.

## License

MIT. See [`LICENSE`](LICENSE).
