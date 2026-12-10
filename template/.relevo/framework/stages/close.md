# Step: close

A checklist that ends a spec. It has no context of its own: whoever finishes the last step of the spec runs it, in that same context.

| Situation | Who closes |
|---|---|
| Light level | the implementer, when it finishes |
| Review found no bugs | the reviewer |
| Review found bugs | the implementer, after fixing them |

Go through every item. If one fails, do not close: tell the user what is missing.

## Checklist

1. **Tests and checks pass.** Run the acceptance tests and the automatic checks now, in this context. At the light level, run the spec's own tests.

2. **Every criterion is met.** Each acceptance criterion of `spec.md` holds, and each task of the plan is done or dropped with its reason.

3. **Every finding has an outcome.** Each row of "Review findings" says how it ended: fixed, new locked test, or backlog. (Not at the light level.)

4. **The map is current.** If this spec changed the system (a new piece, a new layer, a new command, a new place where something lives), update `project/architecture.md`. It describes the present.

   **The map also grows with what was learned.** If this spec worked in an area the map did not cover, add a short paragraph about it: what the area does and where it lives. Write only what was verified, and keep the map short. In an existing project this is how the map gets written: spec by spec, and only for the areas that are actually worked on.

5. **Decisions are recorded.** If a decision taken in this spec affects more than this spec, is hard to reverse, or another agent could choose differently next time, write its record in `project/decisions/`. At the light level, write it in `architecture.md`.

6. **The design is current.** If a token or a base component changed, update `design/tokens.md` and `design/guide.md`.

7. **Debt is written down.** Add to the "Debt" list of `project/backlog.md` what this spec left less clean than it should be: duplication, an inconsistent pattern, a shortcut. Be specific about where. Writing "none" is fine when it is true.

8. **Changed tests are listed** (light level only). In "Closing notes", list every test that was changed or deleted during this spec and why. Tests are free at this level, so this does not block; it makes the change visible to the user.

9. **The spec is marked closed.** Set the status in the header of `spec.md` to `closed` and fill in "Closing notes" in `memory.md`. The spec's folder stays where it is, so paths that point to it keep working.

The handoff that follows marks the spec `closed` in `state.md`.

## The cleanup alert

After item 7, look at the whole "Debt" list. If it has grown to the point where it would slow down or put at risk the next spec, tell the user: name the items that worry you and suggest a cleanup session before going on.

It is a suggestion. The user may skip it, for example when they are in a hurry. Skipped or not, the list stays.
