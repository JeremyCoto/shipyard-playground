# Build note: Pluralize the session count label

Issue #27, round 1.

The simulated model client recorded this note instead of implementing the change, so every
stage of the factory (gate, reviews, approval, pull request) can be exercised without calling a
model.

## Scope

Add a helper that returns 1 session or N sessions for a given count, and cover singular, plural and zero with unit tests.

## Checks

`bash factory/checks.sh` must pass on the branch.

## Links

- Issue: https://github.com/JeremyCoto/shipyard-playground/issues/27
