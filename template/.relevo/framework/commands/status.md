# /rv-status

Turns on the user's panel and rebuilds it. The panel is one page, `.relevo/status.html`, that shows the whole project at a glance: where it is, what is missing and what is under discussion. A program builds it from the project's files, so it costs the user almost nothing and it cannot say anything the files do not say.

This is not a relay. Do not run the pickup, and do not load the rules, a role or a stage.

The user may pass `off` to turn the panel off.

1. If `.relevo/state.md` does not exist, tell the user to run `/rv-pickup` first, and stop.
2. If `.relevo/project/roadmap.md` does not exist (a project from before the roadmap), create it from `.relevo/framework/templates/roadmap.md`: put the specs of the table in `state.md` under "Not placed yet", each with the goal its `spec.md` gives, and leave the milestones for the user to decide. Invent nothing.
3. In `state.md`, set the line `Panel:` to `on` (or `off`, if the user asked for that; then stop here). Add the line under "Level" if it is missing.
4. Run `relevo status`. If that command does not exist, run `npx --yes @yotfil/relevo-ai status`.
5. Tell the user where the page is, and repeat anything the command said it could not read. Do not open, read or edit the page yourself: it is long, and it is written for a person.

From now on `/rv-handoff` rebuilds the page each time a stage or a spec changes status.
