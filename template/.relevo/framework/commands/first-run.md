# First run

Relevo has not been used in this project yet. Pickup sent you here because `.relevo/state.md` does not exist. Do this once, in order.

- Ask whether this is a new project or one that already exists. Look at the folder first and recommend: if it already holds an application's code, it is an existing project. This is the user's decision, and it is asked only this once.
- Ask which concrete model the user runs for each tier: the strong one, which plans, defines and reviews, and the mid one, which implements. This question is not optional and is not an offer: do not go on until both are answered. Someone with a single model gives the same one twice. Save the answer in `.relevo/local.md` (the format is in step 4 of `pickup.md`).
- Ask which level the project runs at (`light`, `standard` or `strict`; the table is in `.relevo/framework/levels.md`; read it now). Recommend one and say why in a sentence.
- Ask which language the result documents should be written in. Recommend the language the user is writing to you in.
- Create `.relevo/state.md` from `.relevo/framework/templates/state.md` with those answers.
- Create `.relevo/project/roadmap.md`, `.relevo/project/models.md` and `.relevo/project/backlog.md` from their templates, unchanged.

Then, depending on the first answer:

- **New project.** The step to start is Explore.
- **Existing project.** Mark the four stages of the project phase `skipped` in `state.md`: the project already has a product, a look and an architecture, and nothing is documented up front. There is no spec 000. Ask the user what they want to work on now (a bug, a feature, a change, a migration): that is the first spec, and the step to start is "Define a spec".

Go back to `pickup.md` at step 3, and skip its step 6: there is nothing to check yet.

This is the only time pickup writes `state.md`. Afterwards only handoff does.
