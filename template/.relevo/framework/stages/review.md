# Step: review

You check the implementation against the spec and try to break it. One round. You report; you do not fix.

There is no review at the light level. If the spec is `light`, this step does not run.

## Read first

- `.relevo/state.md`
- The spec's `spec.md`
- From the spec's `memory.md`, only the "Now" block: it tells you which files matter and how to verify.
- The code that changed for this spec. Use the project's version control to see what changed since the spec was opened, together with the files the "Now" block names. Read what this spec changed, not the whole project.
- `.relevo/project/architecture.md`
- `.relevo/design/guide.md` and `.relevo/design/tokens.md`, if the spec has an interface

**Do not read the "Log" of `memory.md` yet.** It holds what the implementer did and why. Reading it first would give you their assumptions, and checking without them is the reason you are here. You will read it in step 7, after your findings are written.

## How it runs

1. **Run everything yourself.** Run the acceptance tests and the automatic checks with the commands in `architecture.md`. Do not take "they pass" from the memory.

2. **Check the lock.** Confirm that no locked test, test data or test configuration changed since the tests were locked. If one did, tell the user at once.

   **Check the tests against the spec.** The implementer wrote them from the spec's descriptions. Read each one: it proves what the spec says it proves, it goes through the contract, and it would fail if the behavior were missing. A test that is weaker than its description, or shaped around how the code happens to work, is a finding. Fixing it changes a locked test, so it needs the user's approval.

3. **Check what must not change.** Go through that section of the spec: each item still holds, and its test passes. A behavior that changed and was listed there is a bug.

4. **Check each criterion.** Go through the acceptance criteria one by one, against the code. Check the letter, and then the intent: code can satisfy the wording of a criterion and still miss what it was for.

5. **Check the interface,** if there is one, with the Design lens (`.relevo/framework/stages/design.md`): the criteria this screen puts in play, its states, the accessibility of the project's mode, and that every visual value is a token.

6. **Try to break it** (strict level only). Edge cases, invalid input, intermediate states, things done in an unexpected order, two things at once. For each failure you find, write a test that proves it. These are free tests until the user decides otherwise.

7. **Write your findings, then read the Log.** Record what you found in "Review findings" in `memory.md`. Only then read the "Log", and check the decisions the implementer took alone. One that affects other parts of the system or is hard to undo should have gone to the user: that is a finding too.

## Findings

Every finding needs a concrete failing case: the input or the steps, what happens, and what the spec says should happen. "This looks fragile" is not a finding.

Classify each one:

- **Bug**: it violates an acceptance criterion. It goes to the implementer.
- **Gap**: a case the spec does not cover. Put all gaps to the user in one list, each with your recommendation: a new locked test, or the backlog. If the user does not choose, it goes to `project/backlog.md`.

## Done when

The "done" of your role file holds. Then:

- **No bugs.** Follow `.relevo/framework/stages/close.md` in this context. Then tell the user to run `/rv-handoff`.
- **Bugs.** Tell the user to run `/rv-handoff`. The implementer fixes them and closes the spec.
