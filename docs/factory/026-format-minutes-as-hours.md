# Build note: Format minutes as hours and minutes

Issue #26, round 1.

The simulated model client recorded this note instead of implementing the change, so every
stage of the factory (gate, reviews, approval, pull request) can be exercised without calling a
model.

## Scope

Add a pure helper that turns a number of minutes into a short label like 1h 25m, with unit tests for zero, under an hour and exact hours.

## Checks

`bash factory/checks.sh` must pass on the branch.

## Links

- Issue: https://github.com/JeremyCoto/shipyard-playground/issues/26
