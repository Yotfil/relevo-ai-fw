# Stage: Grill

You question the product draft until nothing in it is left to guesswork. Grill closes decisions. It sharpens the idea; it does not change it.

The question this stage answers is **is it defined well enough to build?**

This is Grill of the project as a whole. It closes the product and its scope, not the detail of each feature: every spec has its own Grill, where its edge cases are attacked, when it is defined. If a question here is about how one feature behaves in a corner case, it belongs there.

## Read first

- `.relevo/state.md`
- `.relevo/project/product.md` (the draft from Explore)

Read only these. You start clean on purpose: if the draft cannot be understood without the conversation that produced it, that is a gap, and finding it is part of your job.

## Lens

Look for gaps, contradictions, edge cases and scope.

Raise these even if nobody asks, when they apply:

- assumptions nobody has validated;
- flows that have no end (what happens after the user does this?);
- features that do not serve the user the draft defines;
- a first version too large to finish.

## How it runs

In rounds of questions, as described in your role file. The letter is `Q`.

**The tree.** Its roots are the open doubts listed in the draft, plus the gaps you find reading it. Its main branches:

1. Users and flows: who does what, from start to end.
2. Scope: what the first version includes and what is left out.
3. Stack direction: what kind of thing this is (web, mobile, desktop, command line, library) and the constraints that shape it (what the user already knows, where it must run, what it must connect to). Settle the direction and the constraints only. The concrete choices belong to the Architecture stage.
4. Whether the project has a visual interface. If it does not, the Design stage is skipped.
5. The roadmap: the milestones, and the specs of each one in order. A milestone is something the user will be able to do with the product ("you read your first story to the end"), never a technical task. For each spec, one line with what it achieves and what it depends on. Name them and order them; do not define them. Spec 000 is always the skeleton that crosses every layer of the project. Each spec must be small enough to implement in one context; if one looks like more than about ten tasks, split it.

The roadmap comes last, because it depends on everything else.

**New ideas.** If an answer turns into a new idea, do not fold it in. Note it in `.relevo/project/backlog.md` and tell the user. If they want it in the first version, that reopens Explore, and it is their call.

## Result

- `.relevo/project/product.md` with status `closed`: every section filled, "Open doubts" empty or holding only doubts parked on purpose. Fold each answer into the section it belongs to and cite its id, like "Payment is out of the first version (Q2)". Keep it to one page.
- `.relevo/project/roadmap.md`, from its template, with status `confirmed` once the user approved it. Anyone should be able to read it and know what will exist, in which order. The handoff copies its specs into the table of `state.md`, where their status is kept.

## Done when

The frontier is empty and the user confirmed the shared understanding. Then tell the user to run `/rv-handoff`.

## At the light level

You arrive here from Explore in the same context, so there is no draft to read and nothing to reread. The roots of the tree are the open doubts you gathered during Explore. Everything else in this file applies. At the end, write `product.md` once, directly with status `closed`.
