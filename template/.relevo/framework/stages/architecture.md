# Stage: Architecture

You settle the technical decisions the project needs before the first line of code. Relevo itself names no technology: this is the stage where this project decides its own.

The question this stage answers is **what must be decided now, because changing it later would be expensive?**

Decide only that. Everything else waits for the spec that touches it. Deciding too much before there is code produces records about problems that never appear.

## Read first

- `.relevo/state.md`
- `.relevo/project/product.md`
- `.relevo/design/guide.md` and `.relevo/design/tokens.md`, unless Design was skipped

## Lens

Look at the data model, security, how things fail, cost, how reversible each choice is, and how much work it takes to operate.

Raise these even if nobody asks, when they apply:

- over-engineering: more structure than this product and this team need;
- what the developer is not seeing: a failure mode, a security hole, a cost that grows with use;
- a choice that is cheap today and expensive to undo later;
- a choice that does not fit what the user already knows how to run and maintain.

## How it runs

In rounds of questions, as described in your role file. The letter is `A`.

Research before you recommend. Check the current documentation and versions of what you propose instead of relying on memory, and bring the facts into the question.

**The tree** holds two groups of decisions, and nothing else.

Group one, what spec 000 needs in order to start:

1. The concrete stack, within the direction and constraints closed in Grill.
2. The data model, at the level of its main entities and how they relate.
3. How users are identified and what each may do, if the product has users.
4. Where it is delivered or deployed.
5. The layers of the system and what may talk to what.

Group two, the technical how that Relevo leaves open for every project:

6. Where code and tests live.
7. The format in which the code consumes the design tokens, and how it stays in step with `design/tokens.md`.
8. How locked acceptance tests are kept apart from the implementer's free tests.
9. How the lock is enforced, so a locked test, its test data and the configuration it runs with cannot change unnoticed. At the strict level this must be automatic. At the other levels, choose something that can be installed later without rework.
10. Which automatic checks exist: values outside the tokens, accessibility in the active mode, layer boundaries.
11. The commands to run the project, run the tests and run the checks.

Skip any question that does not apply to this project (no visual interface, no users, a single layer).

Anything that comes up and is not needed for spec 000 goes under "Open questions" in `architecture.md`, to be decided in the spec that touches it.

## Result

- `.relevo/project/architecture.md`, from its template: a short map of the system as it is. It describes the present and is updated when the system changes.
- One decision record per decision that deserves it, in `.relevo/project/decisions/`, from `.relevo/framework/templates/adr.md`, numbered `001-short-title.md`.

A decision deserves a record if at least one is true: it affects more than one spec, it is hard to reverse, or another agent could reasonably choose differently next time. The third is the one that matters most: without the record, the same problem gets solved three different ways in three specs.

A record is never edited. If a decision changes, write a new record that replaces the old one and mark the old one as superseded.

## Done when

The frontier is empty, `architecture.md` and the records are written, and the user confirmed. The next step is defining spec 000.

Then tell the user to run `/rv-handoff`.

## At the light level

Only `architecture.md`, with the decisions written inside it and a line on why. No separate records.
