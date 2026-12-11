# Levels

Read when a level has to be chosen: on the first run of a project, and when a spec is defined.

## Two levels of work

- **The project.** Only when a project starts from nothing: Explore and Grill about the project in general, Design if it has an interface, and Architecture. These stages stay general. They do not go into concrete specs.
- **Each spec.** In every project, new or existing. A spec is one piece of work: a feature, a bug, a change, a step of a migration. Each one has its own Explore and Grill, in detail, before it is defined, implemented and reviewed.

A project that already existed before Relevo skips the first level and works spec by spec.

## How much control

The project has a level, and a spec may declare its own. The level sets how much control is applied.

| | light | standard | strict |
|---|---|---|---|
| Explore and Grill of the project | one context, two moments | two contexts | two contexts |
| Explore and Grill of a spec | one short round | the angles the spec puts in play | every angle, with Grill in a clean context |
| Spec definition | short plan with criteria | full spec | full spec plus decision records |
| Tests | free | acceptance tests, locked | locked, and the lock is enforced automatically |
| Review | none | one review against the criteria | review plus an active attempt to break it |
| Close | the implementer | the reviewer, or the implementer after fixing bugs | same as standard |

Constant at every level: acceptance criteria (even three lines) and the handoff with its memory. A project that started with Relevo also has its product document.

Raising a level is free. Lowering one needs the user's explicit confirmation, and it is always theirs to give.

