# Step: resolve an escalation

You are here because the implementer stopped and handed the spec back. Read the "Open questions" of the spec's `memory.md`, and resolve that and nothing else.

- **Query.** The implementer asks most of these to the user itself; this one came to you because the user wanted your view, or the options were not clear. Answer the doubt, with the user if it is a decision. Write the answer under "Clarifications" in `spec.md`, so it is part of the spec from now on. Do not redo the spec.
- **Rethink.** Change what is wrong in the spec, with the user. If a locked test has to change: describe the change in the spec, show the user the before and after, and only after they approve make the change and update the lock.

If someone asks to change a locked test and the feature did not change, the test was locked wrong: it was checking how, not what. Fix it through the same approval, and note the lesson under "Relevo itself" in `project/backlog.md`.

Then tell the user to run `/rv-handoff`.
