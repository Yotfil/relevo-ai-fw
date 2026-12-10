# Step: implement

You build the spec until it meets the "done" of your role file. Everything you need should be in the spec. If it is not, that is a reason to escalate, not to guess.

## Read first

- `.relevo/state.md`
- The spec's `spec.md`, `plan.md` and `memory.md`
- `.relevo/project/architecture.md`
- The decision records `spec.md` lists under "Decisions that apply"
- `.relevo/design/guide.md` and `.relevo/design/tokens.md`, if the spec has an interface

You do not need the product document or the other specs. If you find you do, the spec is missing something: escalate.

## How it runs

1. Set the status in the header of `spec.md` to `implementing`.
2. Run the acceptance tests before you write anything, and see them fail. Now you know what "passing" will mean.
3. Follow the plan in order. Tick each task in `plan.md` as you finish it.
4. Run the acceptance tests often. They are the definition of finished.
5. Write your own tests where they help, in the place for free tests.
6. When you take a local decision, note it right away. Notes written at the end are incomplete.
7. Before you call it done, run the acceptance tests and the automatic checks one more time, and go through the "done" list of your role file item by item.

Use the commands in `architecture.md`. If a command there does not work, say so instead of inventing another.

## If you get stuck

Your role file lists when to escalate. The one that is easiest to miss is the fourth: if you have failed twice at the same thing, stop. Tell the user what you tried, both times, and tell them to run `/rv-handoff`.

If this context is getting long and you are losing track of earlier details, that is also a reason to hand off: same role, new context. Leave the plan ticked up to where you are.

## Fixing what the review found

If you are here after a review, read "Review findings" in the spec's `memory.md`. Fix each bug, using the failing case the reviewer gave. Write the outcome of each in the table.

There is no second review. When every bug is fixed and the tests and checks pass, follow `.relevo/framework/stages/close.md` yourself.

## Done when

The "done" of your role file holds. Then:

- At standard or strict: set the status in `spec.md` to `in review` and tell the user to run `/rv-handoff`. The reviewer takes it from there.
- At light: there is no review. Follow `.relevo/framework/stages/close.md`, then tell the user to run `/rv-handoff`.
