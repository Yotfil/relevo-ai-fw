# Step: define a spec

You turn one line of the roadmap into something an implementer on a cheaper model can build without guessing: criteria, a contract, a plan, and acceptance tests the user approves. Specs are defined one at a time, each just before it is built.

This file also covers resolving an escalation (last section).

## Read first

- `.relevo/state.md`
- `.relevo/project/product.md`
- `.relevo/project/architecture.md`
- The decision records in `.relevo/project/decisions/` that this spec touches. Pick them from the list in `architecture.md`; do not read them all.
- `.relevo/design/guide.md` and `.relevo/design/tokens.md`, if the spec has an interface.
- The spec's own folder, if it already exists.

Lean on `architecture.md` to understand the system. Read code only where this spec touches it. Exploring the whole codebase from scratch at every spec is the most expensive habit this role can have.

## How it runs

Ask the user what you need to know, each question with your recommendation, and group the ones that do not depend on each other. Look up facts yourself.

### 1. Scope

State what the spec includes and what it leaves out, and confirm it with the user. If something the user wants does not fit, it is another spec: add it to the roadmap or the backlog.

### 2. Level

The spec inherits the project level unless it declares its own. Suggest the level you think fits and say why; the user confirms or changes it. Raising it is free. Lowering it needs the user's explicit confirmation.

**Sensitive areas.** If the spec touches authentication, payments, permissions or data migrations and its level is `light`, warn the user and recommend `standard`, saying why. This is a suggestion, not a floor. If the user stays at `light`, do it, and write in the spec header: "sensitive area, light level by user decision".

### 3. Acceptance criteria

Write what must be true when the spec is done, as behavior someone can observe. Number them. Each one must be checkable: if you cannot imagine the test, the criterion is not finished.

If the spec has an interface, apply the Design lens (`.relevo/framework/stages/design.md`), and only the criteria that this screen puts in play. The criteria of the spec must include the states of the screen (empty, loading, error, success) and its accessibility in the project's mode.

### 4. Contract

Define the public interface through which the behavior is reached: what goes in, what comes out, what happens on error. The contract comes before the tests, because the tests go through it. If the contract has to change while implementing, that is a rethink, never a patch to a test.

### 5. Plan

List the tasks, in order, each small and each tied to the criterion it serves. The spec must fit in one implementer context. If the plan goes past about ten tasks, split the spec and tell the user.

### 6. Acceptance tests

Write the tests, as real test code, in the place `architecture.md` gives for locked tests. At least one per criterion.

Lock the *what*, not the *how*. For each test ask: "if the implementation were rewritten without changing the behavior, must this test still pass?" If yes, it can be locked.

A test is locked only if it meets all four:

1. it maps to an acceptance criterion;
2. it goes through the public interface;
3. it verifies an outcome, not an internal step;
4. it is deterministic.

Never lock: snapshots, the internal structure of the interface, private methods, verifications of mocks. Those belong to the implementer's free tests.

If the project can already run tests, run these and confirm they fail because the behavior is missing, and not because the test is broken.

### 7. Approval and lock

Show the user the criteria and the tests, in plain words: what each test proves. When they approve, the tests are locked. Apply the lock the way `architecture.md` says, and write the date in the spec header.

From here on, nobody changes a locked test without the user's approval.

## Spec 000

The first spec is the skeleton: the thinnest thing that crosses every layer the project has, end to end, up to wherever it is delivered. It also sets up what every later spec relies on: the design tokens in the format the code consumes, the base components of the guide, the test runner, the lock, and the automatic checks.

Its acceptance tests prove that the skeleton runs end to end. Since no test runner exists yet, the lock takes effect once the implementer has it working; from that moment the tests are as locked as any other.

At the light level the skeleton shrinks to the minimum that runs and can be delivered, without the automatic checks.

## Result

In `.relevo/specs/<nnn-name>/`:

- `spec.md`, from its template, with status `defined`.
- `plan.md`, from its template.
- The acceptance tests, in the project's test location, locked.

At the strict level, also write a decision record for every decision taken here that deserves one (the test is in `.relevo/framework/stages/architecture.md`).

## Done when

The user approved the criteria and the tests, and the tests are locked. Then tell the user to run `/rv-handoff`.

## At the light level

A short plan with criteria, even three lines. Tests are free, so nothing is locked and step 7 is only the user's approval of the criteria. Use a single file: `spec.md`, with the plan and the memory as sections inside it, and no `plan.md` or `memory.md`.

## Resolving an escalation

You are here because the implementer stopped. Read the "Open questions" of the spec's `memory.md`, and resolve that and nothing else.

- **Query.** Answer the doubt, with the user if it is a decision. Write the answer under "Clarifications" in `spec.md`, so it is part of the spec from now on. Do not redo the spec.
- **Rethink.** Change what is wrong in the spec, with the user. If a locked test has to change: propose the change, show the user the before and after, and update the lock only after they approve.

If someone asks to change a locked test and the feature did not change, the test was locked wrong: it was checking how, not what. Fix it through the same approval, and note the lesson under "Relevo itself" in `project/backlog.md`.

Then tell the user to run `/rv-handoff`.
