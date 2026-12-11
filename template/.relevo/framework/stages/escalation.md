# Step: resolve an escalation

You are here because the implementer stopped. Read the "Open questions" of the spec's `memory.md`, and resolve that and nothing else.

- **Query.** Answer the doubt, with the user if it is a decision. Write the answer under "Clarifications" in `spec.md`, so it is part of the spec from now on. Do not redo the spec.
- **Rethink.** Change what is wrong in the spec, with the user. If a locked test has to change: propose the change, show the user the before and after, and update the lock only after they approve.

If someone asks to change a locked test and the feature did not change, the test was locked wrong: it was checking how, not what. Fix it through the same approval, and note the lesson under "Relevo itself" in `project/backlog.md`.

Then tell the user to run `/rv-handoff`.
