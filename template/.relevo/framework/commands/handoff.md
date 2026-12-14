# /rv-handoff

Handoff is the way out of the work. The next context will start clean and will know only what you leave written. Your job here is to leave the work in a state someone else can take, write it down, tell the user which role and tier comes next, and stop.

Write for a reader who was not here. Anything that exists only in this conversation is lost when it ends.

The rules of the relay are in `.relevo/framework/rules.md`. If this context did not start with a pickup, read them first.

## 1. Name the reason

A handoff happens for one of four reasons. Work out which one applies, because it decides who receives the work.

| Reason | Who receives it |
|---|---|
| The step is finished | the role of the next step (table below) |
| You are blocked | the planner, on its tier |
| This context is saturated | the same role, on the same tier, in a new context |
| The user wants to stop here | the same role, on the same tier |

When the step is finished, the next step is:

| Finished | Next | Role |
|---|---|---|
| Explore | Grill | planner |
| Grill | Design, or Architecture if the project has no visual interface | planner |
| Design | Architecture | planner |
| Architecture | define spec 000 | planner |
| Define a spec | implement it | implementer |
| Explore of a spec, at the strict level (the spec is `draft`) | grill and define it | planner |
| Implement, at standard or strict | review | reviewer |
| Implement, at light | nothing: run the close checklist now, then define the next spec | planner |
| Review, no bugs | nothing: run the close checklist now, then define the next spec | planner |
| Review, with bugs | fix them, then close | implementer |
| Resolve an escalation | back to implementing | implementer |

The planner and the reviewer use the strong tier and the implementer uses the mid tier, unless `state.md` has the line `Tiers: changed`; then the tiers are in `.relevo/project/models.md`.

Which concrete model that tier is for this user is in `.relevo/local.md`. The signal names it, so the user knows exactly what to open. If that file is missing, the signal gives the tier alone.

When you are blocked, say which kind of block it is. A **query** is a single doubt: once it is answered, implementing continues. The implementer asks a query to the user in its own context and hands off only when the user wants the planner's view. A **rethink** means the spec itself is wrong and has to go back to definition.

## 2. Leave the work takeable

- Save what you produced. Nothing may exist only in the conversation.
- Only call a step finished if it meets the "done" of your role file and stage file, and you checked it in this context. A stage of the project phase is finished only after the user confirmed it.
- If the step is not finished, leave it at a point where the next context can continue without redoing your work, and say exactly where that point is.
- If closing the spec falls to you (see the table above), follow `.relevo/framework/stages/close.md` before going on.

## 3. Write the memory

Do not copy what already lives in another file. Point to it by path. The memory holds what is not written anywhere else: what happened, what was decided and why, and what comes next.

**Work on a spec** goes in `.relevo/specs/<nnn-name>/memory.md`. Create it from `.relevo/framework/templates/memory.md` if it does not exist. At the light level a spec is a single file, so the memory is the "Memory" section of its `spec.md`.

- Rewrite the "Now" block so it describes the present. It is not a history.
- Add one entry at the top of "Log" for this session. Keep the five newest entries in full and shrink each older one to a single line: the next context pays for every line it reads.
- Update the status in the header of `spec.md` if the step changed.

**Work on a stage of the project phase** goes in the result document of that stage. Update the status in its header (`draft` or `closed`). If the stage is not finished, leave a short "Open" section at the top with where the next context should continue: for a stage that runs on rounds, the number of the last question answered and the questions still open.

## 4. Update the index

Update `.relevo/state.md` only if one of these changed:

- the status of a stage (`pending`, `in progress`, `closed`, `skipped`);
- a spec was opened or closed;
- the "Read first" list (a new result document now exists).

If a spec was added, split, reordered or dropped, make `.relevo/project/roadmap.md` say the same: it holds the route, `state.md` holds its status.

Then rewrite its "Next" section in one or two lines. Keep the file to one page: it is an index that points to documents, never a copy of them.

**The panel.** If `state.md` has the line `Panel: on` and you changed `state.md` or the roadmap in this step, run `relevo status` (or `npx --yes @yotfil/relevo-ai status` if that command does not exist). It rebuilds the user's page from the files. Do not open, read or edit the page yourself. If the command cannot run, say so in one line and go on.

Leaving `state.md` alone the rest of the time is deliberate. It lets two contexts work on different specs at once without overwriting each other.

## 5. Print the signal and stop

Print this block, with the labels in the user's language:

```
── RELEVO ──────────────────────────────
Reason:  <why this context stops>
From:    <your role>
To:      <receiving role> · <strong | mid> tier · <this user's model for that tier>
Next:    <the first concrete thing the next context does>
Start:   open a new context on that model and run /rv-pickup <target, if one is needed>
────────────────────────────────────────
```

After the signal, stop. Do not continue the work in this context, even if the user's next message looks like a small request about it: point them to the new context. The exception is a correction to the handoff itself (something you wrote down wrong).
