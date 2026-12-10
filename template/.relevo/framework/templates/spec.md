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

<!-- From Explore. What is there today, naming the files. For a bug: how to reproduce it, where it happens and its cause. Short. -->

## Scope

- In: <what this spec includes>
- Out: <what it leaves for another spec or for the backlog>

## What must not change

<!-- Only in code that already existed. Behavior this spec must leave exactly as it is, each with the test that proves it.
Delete the section when the spec builds something new. -->

| Behavior | Test |
|---|---|
| | <path> |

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

| Criterion | Test | What it proves, in plain words |
|---|---|---|
| AC1 | <path> | |

## Decisions that apply

<!-- The records in project/decisions/ the implementer must follow for this spec. -->

## Clarifications

<!-- Answers to escalations, and approved changes to a locked test, newest first, each with its date. They are part of the spec from the moment they are written. -->

## Plan

<!-- Light level only: the tasks, as a checklist. At the other levels this lives in plan.md. -->

## Memory

<!-- Light level only: the "Now", "Log" and "Closing notes" of the memory template. At the other levels this lives in memory.md. -->
