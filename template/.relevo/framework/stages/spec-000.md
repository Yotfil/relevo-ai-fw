# Spec 000: the skeleton

Read together with `define.md`, only when defining the first spec of a project that started new.

The first spec is the skeleton: the thinnest thing that crosses every layer the project has, end to end, up to wherever it is delivered. It also sets up what every later spec relies on: the design tokens in the format the code consumes, the base components of the guide, the test runner, the lock, and the automatic checks.

Its acceptance tests prove that the skeleton runs end to end. No test runner exists yet, so here the implementer sets it up first, then writes the tests the spec describes and gets them locked as in any other spec.

At the light level the skeleton shrinks to the minimum that runs and can be delivered, without the automatic checks.
