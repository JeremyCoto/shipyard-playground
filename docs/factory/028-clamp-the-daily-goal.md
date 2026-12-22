# Build note: Clamp the daily goal between 5 and 600 minutes

Issue #28, round 1.

The simulated model client recorded this note instead of implementing the change, so every
stage of the factory (gate, reviews, approval, pull request) can be exercised without calling a
model.

## Scope

Add a helper that clamps a daily goal in minutes to the range 5 to 600, rounding to whole minutes, with unit tests for both edges.

## Checks

`bash factory/checks.sh` must pass on the branch.

## Links

- Issue: https://github.com/JeremyCoto/shipyard-playground/issues/28
