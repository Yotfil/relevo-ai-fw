# Step: implement

You build the spec until it meets the "done" of your role file. Everything you need should be in the spec. If it is not, that is a reason to ask, not to guess.

## Read first

- `.relevo/state.md`
- The spec's `spec.md`, `plan.md` and `memory.md`
- `.relevo/project/architecture.md`
- The decision records `spec.md` lists under "Decisions that apply"
- `.relevo/design/guide.md` and `.relevo/design/tokens.md`, if the spec has an interface
- The code in the reading list of `spec.md` ("What was found"): those functions and sections, not whole files when they are long.

The planner already explored this code. Do not explore it again: search beyond the list only when a task in front of you needs it, and note in the memory what the list was missing.

You do not need the product document or the other specs. If you find you do, the spec is missing something: ask (see "If you get stuck").

## How it runs

1. Set the status in the header of `spec.md` to `implementing`.
2. Write the acceptance tests and get them locked (next section). Not at the light level, and not if the header already gives a date under "Tests locked".
3. Follow the plan in order. Tick each task in `plan.md` as you finish it.
4. Run the acceptance tests when a task should have made one pass, not after every edit. They are the definition of finished.
5. Write your own tests where they help, in the place for free tests.
6. When you take a local decision, note it right away. Notes written at the end are incomplete.
7. Before you call it done, run the acceptance tests and the automatic checks one more time, and go through the "done" list of your role file item by item.

Use the commands in `architecture.md`. If a command there does not work, say so instead of inventing another. Ask the test runner for its shortest output, a summary or the failures only.

## The acceptance tests come first

The spec describes each acceptance test in plain words, under "Acceptance tests" and "What must not change". You write them, before any other code.

1. Write each test as described, in the place `architecture.md` gives for locked tests: through the contract, checking the outcome the spec names and nothing about how the code is built inside. If a description can be read in two ways, ask the user first.
2. Run them once. A test of new behavior, or one that reproduces a bug, must fail because the behavior is missing, not because the test is broken. A test of what must not change must pass.
3. Show the user, in one short message: each test, its criterion, where it is and how it ran. Ask them to approve.
4. On their yes, apply the lock the way `architecture.md` says, write the date under "Tests locked" in the spec header and fill in the test paths in the spec.
5. Before writing any code, make sure the tests as approved are on record, in the way this project checks the lock (saved in version control, if that is how). If that needs something the user has not allowed, ask. Without it the reviewer cannot tell whether a test changed afterwards.

From then on they are locked, for you as for anyone.

## If you get stuck

Your role file says what to do with a doubt: most are asked to the user right here, with no handoff, and only a rethink goes back to the planner.

The case that is easiest to miss is failing twice at the same thing: stop. Tell the user what you tried, both times, and tell them to run `/rv-handoff`.

If this context is getting long and you are losing track of earlier details, that is also a reason to hand off: same role, new context. Leave the plan ticked up to where you are.

## Fixing what the review found

If you are here after a review, read "Review findings" in the spec's `memory.md`. Fix each bug, using the failing case the reviewer gave. Write the outcome of each in the table.

There is no second review. When every bug is fixed and the tests and checks pass, follow `.relevo/framework/stages/close.md` yourself.

## Done when

The "done" of your role file holds. Then:

- At standard or strict: set the status in `spec.md` to `in review` and tell the user to run `/rv-handoff`. The reviewer takes it from there.
- At light: there is no review. Follow `.relevo/framework/stages/close.md`, then tell the user to run `/rv-handoff`.
