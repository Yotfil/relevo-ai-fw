# Relevo

A way of building a complete application with AI, in stages, handing the work from one context to the next.

*Relevo* is Spanish for relay: the handoff between runners. That handoff is the heart of it. A strong model thinks, a cheaper model builds, and every context starts clean and reads what the previous one left written.

**Status: v0.1, still being tried.** Everything here is a hypothesis and is expected to change. See [Trying it](#trying-it).

## Contents

- [What it gives you](#what-it-gives-you)
- [Quick start](#quick-start)
- [The idea](#the-idea)
- [The commands](#the-commands)
- [A project from start to finish](#a-project-from-start-to-finish)
- [The roadmap and the panel](#the-roadmap-and-the-panel)
- [Levels](#levels)
- [Models](#models)
- [Locked tests](#locked-tests)
- [What is in the folder](#what-is-in-the-folder)
- [The `relevo` command](#the-relevo-command)
- [Harnesses](#harnesses)
- [Updating](#updating)
- [Trying it](#trying-it)

## What it gives you

- **A global roadmap.** The product is closed first, then split into milestones and small specs. One file holds the route, and one page shows you the whole project at a glance.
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

The first time, it asks a few things: whether the project is new or already exists, which model you use for planning and which for implementing, the level of the project, and the language of the documents. In a new project it then starts the first stage, Explore, and you tell it your idea. In an existing one it asks what you want to work on: a bug, a feature, a migration.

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
| Planner | strong | explores the idea, closes the product, designs, decides the architecture, defines each spec and what its tests must prove |
| Implementer | mid | writes the tests the spec describes, then the code until they pass |
| Reviewer | strong | checks the result in a clean context, without the implementer's assumptions |

The strong model is used where a mistake is expensive (deciding what to build and checking that it was built). The cheaper model does the bulk of the work, inside limits the strong one set.

You switch context and model by hand. Relevo has no orchestrator and runs no agents for you: it tells you what to open next, and you open it.

**It runs only when you ask.** Installing Relevo does not change how your AI tool behaves in the project. Open it to ask a question or to look something up and it works as always: no pickup, no questions about models. Relevo starts when you run `/rv-pickup` and ends at the handoff. The only thing it leaves on at all times is one line in `AGENTS.md`: do not change a locked test.

## The commands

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
Reason:  the spec is defined and you approved its criteria
From:    planner
To:      implementer · mid tier · <your model for that tier>
Next:    write the acceptance tests of spec 003
Start:   open a new context on that model and run /rv-pickup spec 3
────────────────────────────────────────
```

After the signal that context is finished. Further work goes to the new one.

## A project from start to finish

Relevo works at two levels.

| Level | When | What happens |
|---|---|---|
| The project | once, and only in a project that starts from nothing | Explore, Grill, Design and Architecture, about the project in general |
| Each spec | in every project, new or existing | Explore, Grill and Define that one piece of work in detail; then implement and review it |

**A project that already exists skips the first level.** Nothing is documented up front. You go straight to the work, spec by spec, and the map of the system gets written as the specs go: each one adds what it learned about the area it touched.

### The project, on your strongest model

| Stage | What happens | What it leaves |
|---|---|---|
| Explore | You bring the idea. The AI researches, gives its opinion and proposes alternatives. It ends when you say the idea is stable. | a product draft |
| Grill | The AI questions the draft in rounds until nothing is left to guesswork. It can sharpen the idea, not change it. | the product closed (one page), and the roadmap: milestones and their specs |
| Design | A short brief, three clearly different directions as disposable prototypes, one chosen and refined. Skipped if the project has no visual interface. | design tokens and a usage guide |
| Architecture | Only the decisions that would be expensive to change later, and the technical choices Relevo leaves to each project. | a map of the system and its decision records |

Each stage runs in its own clean context. These stages stay general: they name the specs and order them, and leave the detail of each one for later.

In an existing project they are skipped, but you can still open one on demand, `/rv-pickup design` for a full redesign, say. It then starts from what the project already is.

**Question rounds.** In Grill, Design and Architecture, and in the Grill of each spec, the AI looks for what the plan leaves unresolved and asks about it. It asks every question it can ask at once, each with its own proposed answer:

```
Q1 - Who is the first user: the reader, or the person who writes the stories?

Proposal: The reader. The draft describes only reading sessions, so writing tools can wait.

---

Q2 - The draft does not say what happens when a reader closes the app halfway through a story. Where do they land when they come back, and what do they lose?

Proposal: On the last decision they took, losing nothing. Starting over would punish short sessions.
```

To accept a proposal, say so ("Q2, your proposal"). Your answers unlock the next round. The stage ends when no question is left open, and you confirm.

**The design stage** is the strictest. It is judged on nine criteria: useful, intuitive, feedback and control, accessible, time to value, a reason to return, desirable, trustworthy, and context of use. Accessibility has two modes, `base` (a minimum that costs no creativity) and `full` (WCAG 2.2 level AA as a gate); you choose in the first round.

### Each spec

A spec is one piece of work that fits in one implementer context: a feature, a bug, a change, one step of a migration. In a new project the first one, spec 000, is a skeleton that crosses every layer end to end.

```
/rv-pickup  [strong]  Explore, grill and define the spec.
                      You approve the criteria and what each test must prove.
/rv-handoff
/rv-pickup  [mid]     Write the acceptance tests. You approve them, and they are locked.
                      Implement until the locked tests pass.
                        a doubt  -> it asks you right there and goes on
/rv-handoff
/rv-pickup  [strong]  Review, one round, reading only the spec and what changed.
                        no bugs  -> the reviewer closes the spec right there
                        bugs     -> /rv-handoff -> [mid] fixes them and closes
/rv-handoff
```

Two strong-model contexts per spec: one to define, one to review. The strong model decides and checks; everything that is mostly typing, the tests included, is done by the cheaper one.

**Defining a spec has three moments.**

1. **Explore.** You say what you want; the AI finds out what is really there. For a bug it reproduces it, finds where it happens and looks for the cause, not the symptom. It gives its opinion on the options.
2. **Grill.** The AI attacks the plan, to close as many gaps as possible before a line is written. It goes through a fixed list of angles and asks about the ones the spec puts in play:
   - inputs and limits: empty, huge, invalid, duplicated;
   - states and sequences: halfway done, repeated, interrupted, two at once;
   - failures: what happens when something it depends on fails, and how it is undone;
   - who else is affected: what calls this code, data already stored;
   - permissions and sensitive data;
   - the interface and its accessibility, if there is one;
   - the structure of the system, if the spec changes it;
   - for a bug: where else the same pattern exists, and why no test caught it;
   - for a migration: the order of the changes, and the way back.

   Its last round includes one more question: "Suppose this shipped and failed within a month. What is the most likely cause?"
3. **Define.** What survived is written down, once: the criteria, the contract, the plan, each acceptance test described in plain words, and a reading list of the code this work touches, so the implementer does not explore it again.

Defining is built to stop few times: scope and level are the first questions of the first round, and the scope, the criteria and the tests are put to you in one closing message.

Every gap found in Grill ends in one of three places: a criterion with its test, an exclusion written in the spec, or the backlog. None stays only in the conversation.

**What must not change.** In code that already existed, the spec lists the behavior it must leave exactly as it is, each with a test that proves it. If no such test exists, the implementer writes one that pins the present behavior before anything is touched.

**A fix for a bug** therefore carries three kinds of test: one that reproduces the bug and fails today, one for each other place the same pattern was found, and the ones that prove nothing else changed.

**Work that is too big gets split.** If the Grill finds that the work does not fit in one spec, as a migration of the architecture usually does not, its result is an ordered list of specs, each one leaving the system working.

**When the implementer is blocked.** It stops instead of guessing when a criterion can be read two ways, an architecture decision is missing, it would have to touch something out of scope, it failed twice at the same thing, or the spec contradicts the code. A single doubt it asks you directly, with the options and its recommendation, writes your answer into the spec and goes on: opening another context for one answer costs more than the answer. When the spec itself is wrong, or you want the planner's view, you hand off, a strong-model context resolves only that and writes it down, and you hand back.

**What the review does.** The reviewer reads the spec and the code, never the implementer's conversation, so it does not inherit its assumptions. A finding that breaks an acceptance criterion is a bug and goes back to the implementer. A case the spec does not cover is your call: a new locked test, or the backlog.

**Closing a spec** is a checklist run by whoever finishes its last step: tests pass, every criterion is met, the map of the system and the design files are current, decisions are recorded, and the debt this spec left is written down. When the debt list gets heavy, the AI suggests a cleanup session. You can skip it.

**Two things at once.** Each spec has its own memory, so one context can implement a spec while another defines the next.

## The roadmap and the panel

Two things show the whole project, one for the AI and one for you.

**The roadmap, for the AI.** `.relevo/project/roadmap.md` holds the route: the milestones, each written as something you will be able to do with the product, and under each one its specs in order, with one line on what it achieves and what it depends on. Grill writes it in a new project and you confirm it. In an existing project it starts empty and grows with each spec. The planner reads it before defining a spec, so that one spec does not get in the way of the ones that follow.

**The panel, for you.** One page, `.relevo/status.html`, that opens in any browser:

- where the project is and what comes next;
- what is waiting for you: open questions, review findings with no outcome;
- the roadmap: every milestone and spec with its status, and which specs can start now;
- each spec: what it achieves, tasks done, what was decided along the way, what is still open;
- decisions taken and what is under discussion;
- what was set aside: pending ideas and debt.

It shows only what the project's files say. There are no scores, no traffic lights and no estimates, because a program builds it and a program cannot have an opinion. If the page looks wrong, a file is wrong or out of date.

Turn it on once with `/rv-status`. From then on `/rv-handoff` rebuilds it each time a stage or a spec changes status. You can also rebuild it yourself at any time, with no AI at all:

```
relevo status --open
```

**It costs almost nothing.** The AI does not write the page and never reads it: it runs one command. The page is in your language; the status words (`pending`, `open`, `closed`) stay as the files have them, and the page explains each one at the bottom.

For the program to read them, the headings, table headers and status words of Relevo's documents stay in English. What you write under them is in your language.

## Levels

| | light | standard | strict |
|---|---|---|---|
| Explore and Grill of the project | one context | two contexts | two contexts |
| Grill of each spec | one short round | the angles the spec puts in play | every angle, in a clean context |
| Spec definition | short plan with criteria | full spec | full spec plus decision records |
| Tests | free | acceptance tests, locked | locked, enforced automatically |
| Review | none | one review against the criteria | review plus an attempt to break it |
| Who closes a spec | the implementer | the reviewer, or the implementer after fixing bugs | same as standard |

The level is chosen for the project. A spec can declare its own: a light project can run one spec at strict because you want that one checked properly. Raising a level is free; lowering one needs your confirmation.

At every level you keep acceptance criteria (even three lines) and the handoff with its memory.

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

**Who writes them and who locks them.** The planner decides what each test must prove and describes it in the spec, in plain words; you approve that. The implementer writes the tests from those descriptions before any other code, runs them, and shows you each one. They are locked when you approve them. The reviewer then checks each test against its description, so a test made easier to pass is caught.

If a locked test looks wrong, the implementer stops and hands the spec back: the planner proposes the change and you approve it. The feature may really have changed, and then the test deserves to change. What may not happen is a test changing quietly.

**If a locked test is changed somewhere else,** by hand or by a tool that does not use Relevo, the next `/rv-pickup` notices: it checks the lock on its way in and tells you before anything else which test changed and who changed it. You decide whether to accept the change, and then the test is locked again as it now stands, or not. Relevo does not put the test back by itself: it may be someone else's work.

How the lock is recorded and enforced is decided in each project. At the standard level it is a rule the AI follows and the reviewer checks; at the strict level the project adds an automatic check.

## What is in the folder

```
AGENTS.md          a short notice: Relevo runs only when asked, and locked tests are not changed
.relevo/
  framework/       instructions. Same in every project. You do not edit them.
    rules.md       the rules of a relay, loaded by /rv-pickup
    commands/      pickup, handoff
    roles/         planner, implementer, reviewer
    stages/        explore, grill, design, architecture, define, implement, review, close
    templates/     the starting shape of every document below
  state.md         the index: where the project is and what comes next
  project/         product.md, roadmap.md, architecture.md, decisions/, models.md, backlog.md
  design/          prototypes/, tokens.md, guide.md
  specs/           one folder per spec: spec.md, plan.md, memory.md
  status.html      the panel, built by "relevo status"
  local.md         which concrete model each tier is, for you. Never shared.
```

`relevo init` creates `AGENTS.md` and `.relevo/framework/`. Everything else is created by the work itself, starting with the first `/rv-pickup`.

Your code and tests live in your project, wherever its architecture says. They do not live in `.relevo/`.

Relevo names no technology. Formats, tools, the folder layout of your code and the automatic checks are decided in each project's Architecture stage.

## The `relevo` command

```
relevo init [options]   add Relevo to the current folder
relevo update           bring the Relevo of the current folder up to date
relevo status [--open]  build the page that shows the whole project at a glance
```

`update` is described under [Updating](#updating) and `status` under [The roadmap and the panel](#the-roadmap-and-the-panel). The rest of this section is about `init`.

`init` adds Relevo to the current folder. It copies the framework, asks which harness adapters to add, and tells you what to type next.

| Option | What it does |
|---|---|
| `--adapter <names>` | Adds these adapters without showing the menu. Several are separated by commas: `--adapter claude-code,cursor`. Use `none` for no adapter. |
| `--local` | Keeps Relevo out of the repository. See below. |
| `-y`, `--yes` | Asks nothing. Adds no adapter unless `--adapter` is given, and is not local unless `--local` is given. |
| `-h`, `--help` | Shows the help. |
| `-v`, `--version` | Shows the version of the command. Inside a project with Relevo it also shows the version of the project and says whether it is behind. |

What it never does:

- **It never overwrites a file that already exists.** Running it twice changes nothing; it lists what it left alone.
- **It never replaces your `CLAUDE.md` or `GEMINI.md`.** If one exists, it offers to add one line to it that loads Relevo's rules.
- **It writes nothing if you leave with Ctrl+C.** Every question is asked before the first file is created.

**Using Relevo in a repository without committing it.** Sometimes you want Relevo for yourself in a repository you share, without adding its files for everyone. In a git repository `init` asks whether to keep Relevo out of it (or pass `--local`). If you say yes:

- Relevo's files are excluded on your machine only, through git's own local exclude file. The shared `.gitignore` is not touched.
- An `AGENTS.md`, `CLAUDE.md` or `GEMINI.md` the repository already has is left exactly as it is.
- Your specs and their memory live only on your machine, with no backup and no history. The code and the tests you write still travel with the repository as usual.
- Your teammates see the tests you locked as ordinary tests and may change them. Relevo tells you at the next `/rv-pickup`.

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

In a project that already has Relevo:

```
npx @yotfil/relevo-ai@latest update
```

or `relevo update`, if you installed the command.

- If a newer version of Relevo exists than the one on your machine, it downloads it and uses it.
- If the project is behind, it replaces Relevo's own files and lists what changed.
- If there is nothing to do, it says the project is up to date.

What it replaces: the folder `.relevo/framework/`, Relevo's `AGENTS.md`, and the commands of the adapters the project already has. What it never touches: everything your project produced (`state.md`, `project/`, `design/`, `specs/`, `local.md`), your own `CLAUDE.md` or `GEMINI.md`, and an `AGENTS.md` that is the project's own.

Open a new context afterwards: a context that is already open keeps the instructions it read.

**Which version do I have?** There are two. The command on your machine has one, and each project has its own, written in `.relevo/framework/VERSION`. Run `relevo --version` inside a project to see both:

```
0.3.1

relevo command:  0.3.1
this project:    0.2.0

This project is behind. Run "relevo update" to bring it up to date.
```

## Trying it

This version exists to be tried and corrected. While you use it:

- When a rule gets in the way, is unclear, or is missing, the AI notes it under "Relevo itself" in `.relevo/project/backlog.md`. Add your own notes there too.
- Watch for the two failure modes of a doubt: the implementer stopping too often, and the implementer guessing when it should have stopped.
- Watch the tests the implementer writes: whether they prove what the spec describes, or something easier.
- Watch which lines of the stage files never produce a useful question. They are candidates to delete.

That list, after one small real project, decides what v0.2 looks like. If you are trying Relevo for someone else, send them that list.

## Not here yet

- Commands other than `init`, `update` and `status`. On purpose: only after the method has been tried.
- Adapters that have been run in their harness, apart from Claude Code.

## License

MIT. See [`LICENSE`](LICENSE).
