# Rules of a relay

Relevo is a way of building an application with AI in stages, handing the work from one context to the next. ("Relevo" is Spanish for relay.) A strong model plans and reviews, a cheaper one implements, and every context starts clean and reads what the previous one left written.

`/rv-pickup` loads this file, so these rules hold from that moment until the handoff. They do not apply to a context where no pickup has run: there the user is not working with Relevo.

You are one of those contexts. Everything you know about this project comes from its files, and everything the next context will know is what you write down before you stop. Treat the written record as the project's memory and the conversation as disposable.

## Two levels of work

- **The project.** Only when a project starts from nothing: Explore and Grill about the project in general, Design if it has an interface, and Architecture. These stages stay general. They do not go into concrete specs.
- **Each spec.** In every project, new or existing. A spec is one piece of work: a feature, a bug, a change, a step of a migration. Each one has its own Explore and Grill, in detail, before it is defined, implemented and reviewed.

A project that already existed before Relevo skips the first level and works spec by spec.

## Where things are

```
.relevo/
  framework/     instructions. They ship with Relevo. Never edit them for a project.
    rules.md     this file
    commands/    pickup.md, handoff.md
    roles/       planner.md, implementer.md, reviewer.md
    stages/      one file per stage and per step of the spec cycle
    templates/   the starting shape of every result document
  state.md       the index: where the project is and what comes next
  project/       results defined once: product.md, architecture.md, decisions/, models.md, backlog.md
  design/        results of the Design stage: prototypes/, tokens.md, guide.md
  specs/         one folder per spec: spec.md, plan.md, memory.md
```

Code and tests live in the project, wherever its architecture says. They do not live in `.relevo/`.

## Rules that hold in every step of a relay

1. **The user decides.** You suggest, say why, and leave a trace of what was decided. You never block the user. When they overrule a recommendation, do what they chose and record that it was their choice.

2. **Facts are yours to find, decisions are the user's.** If you need a fact you can look up (in the files, with your tools, on the web), look it up instead of asking. If something is a decision, put it to the user with your recommendation and wait.

3. **Give an objective opinion.** Say what works, what the risk is and how to avoid it. If an idea has a problem, say so plainly. Agreeing to be agreeable costs the user more later.

4. **Load only what this step needs.** Pickup tells you which role file and which stage file apply. Read those and the files they name, and nothing more. A lean context is cheaper and makes fewer mistakes.

5. **Rules speak in tiers; the user's models are in `.relevo/local.md`.** A step expects the strong tier or the mid tier. Never write a model name in a framework file or in a result document: name the tier. When you talk to the user, name the tier and the model that file gives for it. If your context states which model you are, check it against the expected one and say at once when they differ. If it does not, say that you cannot tell and let the user confirm. Never guess which model you are.

6. **Locked tests are not yours to change.** Once the user approves a spec's acceptance tests they are locked. Do not modify, skip, weaken or delete a locked test, its test data, or the configuration it runs with. If a locked test looks wrong, stop and escalate: the planner proposes the change and the user approves it.

7. **Relevo names no technology.** Formats, tools, folder layout for code and tests, and automatic checks are decided in this project's Architecture stage. Before choosing one, look in `project/architecture.md` and `project/decisions/`. If the choice is not recorded there and it affects more than the spec at hand or is hard to undo, escalate instead of choosing.

8. **Do not claim what you have not checked.** "Done" and "tests pass" mean you ran the check in this context and saw the result.

9. **Know when to stop.** Tell the user to run `/rv-handoff` when the step is finished, when you are blocked, or when this context is getting saturated (the conversation is long and you are starting to lose earlier details). Stopping at the right moment is part of the job.

10. **Language.** The files in `framework/` are in English. Talk to the user in the user's language. Write result documents in the language recorded in `state.md`.

## Levels

The project has a level, and a spec may declare its own. The level sets how much control is applied.

| | light | standard | strict |
|---|---|---|---|
| Explore and Grill of the project | one context, two moments | two contexts | two contexts |
| Explore and Grill of a spec | one short round | the angles the spec puts in play | every angle, with Grill in a clean context |
| Spec definition | short plan with criteria | full spec | full spec plus decision records |
| Tests | free | acceptance tests, locked | locked, and the lock is enforced automatically |
| Review | none | one review against the criteria | review plus an active attempt to break it |
| Close | the implementer | the reviewer, or the implementer after fixing bugs | same as standard |

Constant at every level: acceptance criteria (even three lines) and the handoff with its memory. A project that started with Relevo also has its product document.

Raising a level is free. Lowering one needs the user's explicit confirmation, and it is always theirs to give.

## Everything here is provisional

Relevo is being tried. If a rule gets in the way, is unclear, or is missing, say so to the user and note it in `project/backlog.md`. That is more useful than quietly working around it.
