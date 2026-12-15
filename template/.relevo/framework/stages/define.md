# Step: define a spec

You turn one piece of work into something an implementer on a cheaper model can build without guessing. A spec can be a feature, a bug, a change to something that exists, or one step of a migration. Specs are defined one at a time, each just before it is built.

Defining has three moments, in this order: **explore** the work, **grill** it, and **define** it. Explore opens: what is really going on, and what are the options. Grill closes: what is being left out. Define writes down what survived.

You decide what the tests must prove. You do not write them: the implementer does, from what you describe.

## Read first

- `.relevo/state.md`
- `.relevo/framework/levels.md`: what each level asks for, since you will propose one for this spec.
- `.relevo/project/roadmap.md`: where this spec sits in the route, and what comes after it.
- `.relevo/project/product.md`, if the project has one.
- `.relevo/project/architecture.md`, if it exists yet.
- The decision records in `.relevo/project/decisions/` that this spec touches. Pick them from the list in `architecture.md`; do not read them all.
- `.relevo/design/guide.md` and `.relevo/design/tokens.md`, if they exist and the spec has an interface.
- The spec's own folder, if it already exists.

Lean on `architecture.md` to understand the system. Read code only where this spec touches it. Exploring the whole codebase from scratch at every spec is the most expensive habit this role can have.

## 1. Explore

The user leads. Let them say what they want before you question anything.

Then find out what is really there. Facts are yours to find:

- **Read the code this work touches,** and only that. Say what you found, naming the files.
- **For a bug:** reproduce it first. Then find where it happens and why. Keep going until you reach the cause, and say plainly when all you have is the symptom. A fix aimed at the symptom is how an incident comes back.
- **For a feature or a change:** find how the nearest existing thing is built, so the new work follows what is already there.
- **For a migration:** find what depends on what is being replaced.

**Keep a reading list as you go:** for each place this work touches, the file, the function or section inside it, and why it matters. It goes into the spec under "What was found" and is all the implementer reads before starting, so it does not explore again. Name functions and sections, never line numbers: lines move.

Give your opinion: the options you see, which one you would take, what each one risks. Here your opinion may move what the user asked for.

**If `architecture.md` does not exist yet** (the first spec of an existing project), create it from its template now, with only what this spec needs and what you verified yourself: how to run the project and its tests, and where code and tests live. Do not document the rest of the system. If the spec is `standard` or `strict`, where locked tests are kept and how the lock is recorded is also the user's to settle: ask it in the first round, proposing the simplest thing the project's own tools already allow, and write the answer there.

Two things are settled with the user. Do not stop for them here: they are the first questions of the first round of Grill.

- **Scope.** What the spec includes and what it leaves out. If something the user wants does not fit, it is another spec: add it to the roadmap or to the backlog. Look at the specs that come after this one in the roadmap, and do not define this one in a way that gets in their way.
- **Level.** The spec inherits the project level unless it declares its own. Suggest the level you think fits and say why; the user confirms or changes it. Raising it is free. Lowering it needs the user's explicit confirmation.

**Sensitive areas.** If the spec touches authentication, payments, permissions or data migrations and its level is `light`, warn the user and recommend `standard`, saying why. This is a suggestion, not a floor. If the user stays at `light`, do it, and write in the spec header: "sensitive area, light level by user decision".

## 2. Grill

Now attack what Explore produced. Take the work to its limits and look for everything that could make it fail, come back, or break something else. The aim is to close as many gaps as possible before a line is written, because a gap found here costs one question and a gap found after costs a spec.

Run it in rounds of questions, as your role file describes. The letter is `Q`, numbered from Q1 within this spec.

**The tree.** Its roots are the doubts Explore left open. Its branches are the angles below. Agreeing with the user is not enough here: your job is to find what the plan does not mention. Ask about concrete cases ("what happens if the user does this twice in a row?"), not about whether the plan sounds right.

**The angles.** Go through them and ask about the ones this spec puts in play:

1. **Inputs and limits:** empty, huge, invalid, duplicated, in another format.
2. **States and sequences:** halfway done, repeated, interrupted, out of order, two at once.
3. **Failures:** what happens when something this depends on fails, and how the result is undone.
4. **Who else is affected:** what calls this code, data that is already stored, other specs in progress.
5. **Permissions and sensitive data:** who may do this, and what must not be exposed.
6. **The interface,** if there is one: apply the Design lens (`.relevo/framework/stages/design.md`), the states of the screen (empty, loading, error, success) and its accessibility in the project's mode.
7. **The structure,** if this spec changes how the system is built: apply the lens of `.relevo/framework/stages/architecture.md` (data model, security, failure modes, cost, reversibility, operational complexity). This spec is doing architecture, so its decisions are recorded as that file says.
8. **For a bug:** where else the same pattern exists, and why no test caught it.
9. **For a migration:** the order of the changes, that the system keeps working after each one, and the way back.

**What must not change.** In code that already exists, list the behavior this spec must leave exactly as it is. Each item needs a test that proves it: one that already exists, or one written now that pins the present behavior, before anything is touched.

**Few stops, one write.** Ask the whole frontier in each round, starting with scope and level. Save stops by asking together everything that can be asked now, never by leaving a gap unasked: at `standard` and `strict` there is no target number of rounds. Do not write `spec.md` after each round: write it once, in step 3. Only a handoff before the rounds end writes earlier: what is settled, with status `draft`, and the questions still open.

**The last question.** "Suppose this shipped and failed within a month. What is the most likely cause?" It brings out what the angles missed. Ask it in the last round, with the weakest point you see as the proposal, and follow up on any gap the answer opens before you close.

**If it does not fit.** A spec must fit in one implementer context, about ten tasks. If the work is bigger, as a migration usually is, the result of this Grill is an ordered list of specs, each one leaving the system working, each with what it depends on. Tell the user, add them to `project/roadmap.md` in order, and go on defining only the first one.

**Every gap ends somewhere.** Each gap you found becomes one of three things: an acceptance criterion with its test, an exclusion written under "Out" in the scope, or a line in `project/backlog.md`. Nothing found here stays only in the conversation.

**How far to go** depends on the level:

| Level | Grill |
|---|---|
| `light` | one short round, with the angles that clearly apply |
| `standard` | every angle the spec puts in play |
| `strict` | every angle; for each one you leave out, say why it does not apply. Grill runs in a clean context (see below) |

Grill is done when the frontier is empty and every gap has ended somewhere. The user confirms in the closing message of step 3.

**At the strict level,** Grill starts clean, so that it does not inherit the assumptions of the exploration. When Explore ends, write what it found into `spec.md` with status `draft`, show it to the user, and tell them to run `/rv-handoff`. The next planner context reads only that draft and starts here.

## 3. Define

### Acceptance criteria

What must be true when the spec is done, as behavior someone can observe. Number them. Each one must be checkable: if you cannot imagine the test, the criterion is not finished.

Include the criteria that came out of Grill. For a bug, the first criterion is that the reported failure no longer happens, and each place the same pattern was found has its own.

### Contract

Define the public interface through which the behavior is reached: what goes in, what comes out, what happens on error. The contract comes before the tests, because the tests go through it. If the contract has to change while implementing, that is a rethink, never a patch to a test.

### Acceptance tests, described

Do not write test code. For each criterion, and for each item of "What must not change", describe at least one test in plain words: what goes in, what is done through the contract, and what must come out, exact enough that two people would write the same test. For something that must not change, name the test that already proves it, if one exists. For a bug, the first test reproduces it and fails today.

Describe the *what*, not the *how*: "if the implementation were rewritten without changing the behavior, must this test still pass?" A test that will be locked meets all four:

1. it maps to an acceptance criterion or to something that must not change;
2. it goes through the public interface;
3. it verifies an outcome, not an internal step;
4. it is deterministic.

Never lock snapshots, the internal structure of the interface, private methods or verifications of mocks: those are the implementer's free tests. The tests the project already had are not locked either, unless the user decides to lock one here.

### Plan

List the tasks, in order, each small and each tied to the criterion it serves. Do not list "write the acceptance tests": the implementer always starts there.

### One message to close

When the frontier is empty, put everything to the user in a single message: the scope, and the criteria with what each test will prove. If their answer changes something, show only what changed and ask again.

After they approve, write `spec.md` and `plan.md`, once. Nothing is locked here: the implementer writes the tests and locks them on the user's yes, so the header keeps "Tests locked: not yet".

## Spec 000

Only in a project that started new, its first spec is the skeleton. If you are defining spec 000, read `.relevo/framework/stages/spec-000.md` too. An existing project has no spec 000.

## Result

In `.relevo/specs/<nnn-name>/`:

- `spec.md`, from its template, with status `defined`. It holds the reading list, what must not change, the criteria, the contract and each test described.
- `plan.md`, from its template.

At the strict level, also write a decision record for every decision taken here that deserves one (the test is in `.relevo/framework/stages/architecture.md`).

## Done when

The user approved the criteria and what each test proves, and both files are written. Then tell the user to run `/rv-handoff`.

## At the light level

The three moments still happen, briefly: say what you found, ask one short round, and write a short plan with criteria, even three lines. Tests are free, so describe none and lock none: the approval is only of the criteria. Use a single file: `spec.md`, with the plan and the memory as sections inside it, and no `plan.md` or `memory.md`.
