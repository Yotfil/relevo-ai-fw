---
name: rv-handoff
description: Relevo. Hand off the work before leaving this context - writes the memory, updates .relevo/state.md when a stage or spec changes, and prints which role and tier comes next. Run it when a step is finished, when blocked, or when the context is saturated.
argument-hint: "[why you are stopping, if it is not obvious]"
disable-model-invocation: true
---

Read `.relevo/framework/commands/handoff.md` and follow it exactly.

Note from the user about this handoff (may be empty): $ARGUMENTS
