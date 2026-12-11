# State

<!--
The index of the project: where it is and what comes next.
One page at most. It points to documents; it never copies them.
Created by the first /rv-pickup. After that, only /rv-handoff writes it,
and only when a stage changes status, a spec opens or closes, or the reading list changes.
-->

- Project: <name>
- Started as: <new project | existing project>
- Level: <light | standard | strict>
- Language of result documents: <language>
- Panel: <off | on>
- Updated: <date>

## Project phase

Status is one of: `pending`, `in progress`, `closed`, `skipped`.
In an existing project the four stages are `skipped`: the work goes straight to the specs.

| Stage | Status | Result |
|---|---|---|
| Explore | pending | `project/product.md` (draft) |
| Grill | pending | `project/product.md` (closed) |
| Design | pending | `design/tokens.md`, `design/guide.md` |
| Architecture | pending | `project/architecture.md` |

## Specs

Status is one of: `pending`, `open`, `closed`. The step an open spec is in
(defined, implementing, in review) is written in the header of its `spec.md`, not here.

The route itself (milestones, the goal of each spec) is in `project/roadmap.md`. This table is its status.

| Spec | Status | Level | Depends on |
|---|---|---|---|
| <nnn-name> | pending | <project level, or its own> | <nnn, or none> |

## Next

<One or two lines: what the next context does, as which role, on which tier.>

## Read first

<The result documents a new context should read to know what the project is about.
Empty until Explore produces the first one.>
