# Relevo

A way of building a complete application with AI, in stages, handing the work from one context to the next.

*Relevo* is Spanish for relay: the handoff between runners. That handoff is the heart of it. A strong model thinks, a cheaper model builds, and every context starts clean and reads what the previous one left written.

**Status: v0.1, not yet tried on a real project.** Everything here is a hypothesis and is expected to change. See "Trying it" below.

## What it gives you

- **A global roadmap.** The product is closed first, then split into small specs.
- **A handoff that keeps the thread.** Two commands move the work between contexts and models without losing what was decided.
- **The right model for each job.** Planning and review on your strongest model, implementation on a cheaper one.
- **A design stage with strict criteria.** Usability, accessibility and the reason to come back are settled before the first screen is built.
- **Locked tests.** Once you approve a spec's acceptance tests, the AI cannot change them to make them pass.
- **Levels.** Light for small things, strict for what matters. You choose, per project and per spec.
- **No lock-in.** Plain markdown. It names no tool, no model and no technology.

## How it works

You use two commands.

- **`/rv-pickup`** is the way in. In a clean context it reads where the project stands, checks that against reality, tells you what it is about to do and on which tier, and waits for your yes.
- **`/rv-handoff`** is the way out. It writes down what happened and what comes next, and tells you which role and tier to switch to.

Everything else is what happens between a pickup and a handoff.

**Once per project**, on your strongest model:

| Stage | What happens | What it leaves |
|---|---|---|
| Explore | You bring the idea. The AI researches, gives its opinion and proposes alternatives. | a product draft |
| Grill | The AI questions the draft in rounds until nothing is left to guesswork. | the product closed, and the list of specs |
| Design | A brief, three directions to compare, one chosen. | design tokens and a guide |
| Architecture | Only the decisions that would be expensive to change later. | a map of the system and its decision records |

**Then, for each spec:**

```
/rv-pickup  [strong]  define the spec and its acceptance tests; you approve them
/rv-handoff
/rv-pickup  [mid]     implement until the tests pass
/rv-handoff
/rv-pickup  [strong]  review; if nothing is wrong, the spec is closed right there
/rv-handoff
```

If the implementer hits a doubt it should not resolve alone, it stops. You hand off, a strong-model context resolves just that doubt, and you hand back.

In Grill, Design and Architecture the AI asks in rounds: every question it can ask at once, each with its recommended answer, worded so that "yes" accepts it.

## Install

By hand, for now.

1. Copy the contents of `template/` into the root of your project. That adds `AGENTS.md` and the `.relevo/` folder.
2. Copy the contents of the adapter for your harness, from `adapters/`, into the same root. For Claude Code that is `adapters/claude-code/`. If your project already has a `CLAUDE.md`, do not overwrite it: add the line `@AGENTS.md` to yours instead.
3. If the project is under version control, keep `.relevo/local.md` out of it. With git this is already handled by the `.gitignore` inside `.relevo/`.

No adapter for your harness? See `adapters/README.md`: Relevo works without one.

## Start

Open a context on your strongest model and run:

```
/rv-pickup
```

It sees that the project is new, asks you for the level and the language of the documents, and starts Explore.

From then on the rule is always the same: start every context with `/rv-pickup`, and leave it with `/rv-handoff` when the AI tells you the step is done.

## Levels

| | light | standard | strict |
|---|---|---|---|
| Explore and Grill | one context | two contexts | two contexts |
| Spec definition | short plan with criteria | full spec | full spec plus decision records |
| Tests | free | acceptance tests, locked | locked, enforced automatically |
| Review | none | one review against the criteria | review plus an attempt to break it |

The level is chosen for the project. A spec can declare its own: a light project can run one spec at strict because you want that one checked properly.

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

To update Relevo in a project, replace `.relevo/framework/` and `AGENTS.md`. Nothing your project produced lives there.

## Models

Relevo speaks in tiers, not model names: **strong** for planning and review, **mid** for implementing. Which model each tier is depends on your tools and subscription, and is stored on your machine in `.relevo/local.md`. When a better model ships, you change one line and no rule.

`/rv-pickup` asks for your two models when the project starts. From then on every pickup checks the model before reading anything else: if your harness tells the agent which model it is and it is not the one the step expects, it says so in its first line, before spending your tokens. If the harness does not say, the agent tells you it cannot check and you confirm. It is a warning, not a lock.

## Trying it

This version exists to be tried and corrected. While you use it:

- When a rule gets in the way, is unclear, or is missing, the AI notes it under "Relevo itself" in `.relevo/project/backlog.md`. Add your own notes there too.
- Watch for the two failure modes of escalation: the implementer stopping too often, and the implementer guessing when it should have stopped.
- Watch which lines of the stage files never produce a useful question. They are candidates to delete.

That list, after one small real project, decides what v0.2 looks like.

## Not here yet

- A command-line tool. On purpose: only after the method has been tried by hand.
- Adapters for harnesses other than Claude Code.
