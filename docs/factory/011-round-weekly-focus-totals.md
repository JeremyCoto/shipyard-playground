# Build note: Round weekly focus totals to whole minutes

Issue #11, round 1.

The simulated model client recorded this note instead of implementing the change, so every
stage of the factory (gate, reviews, approval, pull request) can be exercised without calling a
model.

## Scope

The weekly totals helper returns values with decimals, such as 24.6 minutes. Round each total to the nearest whole minute, rounding halves up, and cover zero a…

## Checks

`bash factory/checks.sh` must pass on the branch.

## Links

- Issue: https://github.com/JeremyCoto/shipyard-playground/issues/11
