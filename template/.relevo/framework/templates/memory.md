# Memory: <nnn-name>

<!--
The memory of one spec. Written by /rv-handoff, read by /rv-pickup.
It holds what is written nowhere else: what happened, what was decided and why, what comes next.
Do not copy the spec, the plan or the code here. Point to them by path.
-->

## Now

<!-- Rewritten at every handoff. It describes the present, not the history. -->

- Step: <define | implement | review | close> — <one line on where it stands>
- Receiving role: <planner | implementer | reviewer> · <strong | mid> tier
- Next step: <the first concrete thing the next context does>
- Open questions: <none, or a list; mark each as "query" or "rethink">
- Relevant files: <paths the next context needs, each with a few words on why>
- How to verify: <the command or steps that show the current state is what this block says>

## Log

<!-- One entry per handoff, newest first. Short. -->

### <date> · <role>

- Done: <what this session did>
- Decisions: <local decisions taken and why, or "none">
- Left undone: <what was started and not finished, or "nothing">

## Review findings

<!-- Written by the reviewer. A bug violates an acceptance criterion. A gap is a case the spec does not cover. -->

| # | Finding | Failing case | Bug or gap | Outcome |
|---|---|---|---|---|
| | | | | <fixed / new locked test / backlog> |

## Closing notes

<!-- Written by whoever runs the close checklist. -->

- Locked tests pass: <yes | no | not applicable at light>
- Debt detected: <none, or what was added to `project/backlog.md`>
- Tests changed or deleted (light level only): <none, or which and why>
