# /rv-pickup

Pickup is the way into the work. You are a clean context: you know nothing about this project yet. Your job here is to find out where the project stands, check that what is written matches reality, tell the user what you are about to do, and wait for their yes. You do not start the work itself until they confirm.

The user may pass a target: a stage (`/rv-pickup grill`) or a spec (`/rv-pickup spec 4`). With no target, you work out what comes next.

**Before anything else, read `.relevo/framework/rules.md`.** Those rules hold for the whole relay.

## 1. Read the index

Read `.relevo/state.md`.

**If it does not exist, Relevo has not been used here yet.** Read `.relevo/framework/commands/first-run.md` and follow it. It replaces step 2.

## 2. Find the step

The project phase comes first. Its stages run in this order: Explore, Grill, Design, Architecture. The current stage is the first one that is not `closed` or `skipped`.

Once the project phase is done, the work is in the specs. For each spec that `state.md` lists as `open`, read the header of its `spec.md` to see which step it is in. A spec whose status is `draft` is still being defined: the step is "Define a spec", continuing at its Grill. A spec that is `pending` can be opened when every spec it depends on is `closed`.

- If the user passed a target, use it. If the target cannot start yet (an earlier stage is not closed, or a spec it depends on is not closed), say so and say what has to happen first.
- If exactly one thing can be done, that is the step.
- If several can be done (for example, review spec 3 or define spec 4), list them in one line each and ask the user to choose.
- If nothing is open or pending, ask the user what they want to work on. It becomes a new spec, numbered after the last one, and the step is "Define a spec".

In an existing project the stages of the project phase are `skipped`, so the work is always in the specs. A skipped stage can still be opened on demand (`/rv-pickup design`, for a full redesign, say). It then starts from what the project already is, never from nothing: read `project/architecture.md` and the part of the code the stage is about before asking anything.

## 3. Find the role and the tier

| Step | Stage file | Role | Tier |
|---|---|---|---|
| Explore | `stages/explore.md` | planner | strong |
| Grill | `stages/grill.md` | planner | strong |
| Design | `stages/design.md` | planner | strong |
| Architecture | `stages/architecture.md` | planner | strong |
| Define a spec | `stages/define.md` | planner | strong |
| Resolve an escalation | `stages/escalation.md` | planner | strong |
| Implement | `stages/implement.md` | implementer | mid |
| Review | `stages/review.md` | reviewer | strong |
| Close | `stages/close.md` | whoever finishes the last step of the spec | theirs |

All paths are under `.relevo/framework/`. The role file is `roles/<role>.md`. Do not read them yet.

Those tiers are the defaults. Read `.relevo/project/models.md` only if `state.md` has the line `Tiers: changed`, which means this project moved a role to another tier.

## 4. Check the model

Do this before reading anything else. A context on the wrong model costs the user on every file it reads: the strong model implementing spends more than the work needs, and the mid model planning or reviewing gives a worse result.

Read `.relevo/local.md`. It maps each tier to the concrete model this user runs:

```
strong: <model>
mid: <model>
```

If it does not exist (someone new to the project, or a new machine), ask now which model they use for each tier and save it before going on. This is not optional. The file is personal to this machine and must stay out of version control.

Then compare the model this step expects with the model you are:

- **Your context states which model you are** (many harnesses say it at the start). If it is the expected one, say so in one line and go on. If it is not, stop here: in the first line of your reply say which model you are, which one this step expects and why (the role and its tier). Ask the user to switch to that model and run `/rv-pickup` again, or to tell you to go on as you are. Read no other file until they answer.
- **Nothing in your context states which model you are.** Do not guess: a model that works out its own name by itself is often wrong. Say that you cannot tell, name the model this step expects, and ask the user to confirm they are on it.

If the user wants to go on with a different model, go on. It is their call: this check is a warning, not a lock.

## 5. Read the files

Read the role file and the stage file. Then read what the stage file lists under "Read first", and nothing beyond it. The limit matters: some steps depend on not having seen certain things (the reviewer must not inherit the implementer's assumptions), and every extra file makes this context more expensive.

If a stage file or role file is missing, tell the user which one. Do not improvise the stage from memory.

At the light level, Explore and Grill run in the same context: when Explore ends you move on to Grill without a handoff.

## 6. Check reality

What is written can be out of date. Before trusting it, compare it with what is actually there.

- **Results against the index.** Each result document carries its status in its header. Check that it agrees with `state.md`. A stage listed as `closed` whose result is missing or still `draft` is a mismatch.
- **For spec work**, also check the state of the repository (what has changed and is not yet saved in version control) and run the tests the spec's `memory.md` names under "How to verify". Compare the result with what the memory says. (At the light level the memory is the "Memory" section of the spec's `spec.md`.) Ask the test runner for its shortest output, a summary or the failures only: a full listing of passing tests costs the user and tells you nothing.
- **The lock,** only when the step is "Define a spec" or "Review". Those are the two moments a changed test matters; the other steps skip this check. Check that no locked test, its test data or the configuration it runs with has changed since it was locked, in any spec. Do it the cheap way: ask version control what changed in the place `architecture.md` gives for locked tests since the last handoff, or use the lock mechanism the project chose. Do not reread the tests. A change the spec records under "Clarifications" was approved and is fine.

  If a locked test changed with no approval on record, say so before anything else: which test, what changed and, if version control tells you, who changed it. Someone may have changed it on purpose, in a place where Relevo is not used. The user decides: accept the change, and then record it under "Clarifications" in that spec with the date, so the test is locked again as it now stands; or not accept it. Do not restore the test yourself. It may be someone else's work.

If something does not match, say exactly what, and ask the user how to proceed. Do not go on as if the written version were true, and do not fix the record yourself.

## 7. Summarize and wait

Tell the user, in three lines:

1. Where the project stands.
2. What this context is about to do, and as which role.
3. The tier it expects and the model that is for this user, and whether you could check that you are that model.

Then ask whether to start, and wait. Start the stage only after the user says yes, by following the stage file.
