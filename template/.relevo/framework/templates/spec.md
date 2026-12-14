# Spec <nnn>: <name>

<!--
What must be true when this spec is done, written so an implementer on a cheaper model can build it without guessing.
Short. If it needs more than about ten tasks, it is two specs.
At the light level this is the only file of the spec: the plan and the memory go in its last two sections.
At the other levels, delete those two sections; they live in plan.md and memory.md.
-->

- Status: <draft | defined | implementing | in review | closed>
- Kind: <feature | bug | change | migration step>
- Level: <light | standard | strict> <— why, if it differs from the project level>
- Depends on: <nnn, or none>
- Tests locked: <date | not yet | not applicable at light>
- Updated: <date>

## Goal

<One or two sentences: what the user will be able to do, and which flow of `product.md` it serves.>

## What was found

<!-- From Explore. For a bug: how to reproduce it, where it happens and its cause. Short.
Then the reading list: all the implementer reads before starting. Functions and sections, never line numbers. -->

| File | Where in it | Why it matters |
|---|---|---|
| <path> | <function or section> | |

## Scope

- In: <what this spec includes>
- Out: <what it leaves for another spec or for the backlog>

## What must not change

<!-- Only in code that already existed. Behavior this spec must leave exactly as it is, each with the test that proves it:
one that exists, or one the planner describes and the implementer writes before touching anything.
Delete the section when the spec builds something new. -->

| Behavior | What the test does | Test |
|---|---|---|
| | <what goes in, what must come out> | <path> |

## Acceptance criteria

<!-- Observable behavior. Numbered. Each one checkable by a test. -->

1. <AC1>
2. <AC2>

## Contract

<!-- The public interface the behavior is reached through: what goes in, what comes out, what happens on error.
Defined before the tests. Changing it during implementation is a rethink. -->

## Interface

<!-- Only if the spec has screens. Which screens, their states (empty, loading, error, success),
the Design criteria this screen puts in play, and the accessibility mode. Delete the section otherwise. -->

## Acceptance tests

<!-- The planner describes each test: what goes in, what is done through the contract, what must come out.
The implementer writes them first, the user approves them, and then they are locked and the paths are filled in. -->

| Criterion | What the test does | Test |
|---|---|---|
| AC1 | | <path, filled in by the implementer> |

## Decisions that apply

<!-- The records in project/decisions/ the implementer must follow for this spec. -->

## Clarifications

<!-- The user's answers to the implementer's doubts, answers to escalations, and approved changes to a locked test, newest first, each with its date. They are part of the spec from the moment they are written. -->

## Plan

<!-- Light level only: the tasks, as a checklist. At the other levels this lives in plan.md. -->

## Memory

<!-- Light level only: the "Now", "Log" and "Closing notes" of the memory template. At the other levels this lives in memory.md. -->
