# Build note: Format session durations as hours and minutes

Issue #15, round 2.

The simulated model client recorded this note instead of implementing the change, so every
stage of the factory (gate, reviews, approval, pull request) can be exercised without calling a
model.

## Scope

The duration helper prints raw minutes such as 135. Format durations of one hour or more as 2h 15m, keep shorter ones as plain minutes, and add unit tests for …

## Checks

`bash factory/checks.sh` must pass on the branch.

## Links

- Issue: https://github.com/JeremyCoto/shipyard-playground/issues/15
