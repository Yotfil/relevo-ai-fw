# Relevo

This project has Relevo installed: a way of building with AI in stages, handing the work from one context to the next. **It runs only when the user asks for it.**

| The user runs | What it does | Instructions |
|---|---|---|
| `/rv-pickup` | starts a relay | `.relevo/framework/commands/pickup.md` |
| `/rv-handoff` | ends it | `.relevo/framework/commands/handoff.md` |
| `/rv-status` | builds the page that shows the whole project at a glance | `.relevo/framework/commands/status.md` |

If this harness has no such commands, the user will ask you to read and follow one of those files. That is the same thing.

## When no pickup has run

Work as you would in any project. Answer questions, look things up, make the change the user asks for.

- Do not run the pickup on your own, and do not suggest it unless the user asks how Relevo works.
- Do not ask which model the user is on, which level the project has, or anything else Relevo asks.
- Do not apply Relevo's stages, roles or rules. They are in `.relevo/framework/` and are loaded by the pickup.

## The one rule that always holds

**Do not change a locked test.** The specs in `.relevo/specs/` list acceptance tests the user approved and locked. Do not modify, skip, weaken or delete one of them, its test data, or the configuration it runs with, to make something pass. If the work in front of you needs one of them to change, stop and tell the user which test is locked and why it is in the way. Change it only after they say so.
