# Build note: Use date-fns for week boundaries

Issue #18, round 1.

The simulated model client recorded this note instead of implementing the change, so every
stage of the factory (gate, reviews, approval, pull request) can be exercised without calling a
model.

## Scope

Replace the hand-written week boundary math with the date-fns package as a new dependency, so a maintained library handles weeks, and keep the current tests pa…

## Checks

`bash factory/checks.sh` must pass on the branch.

## Links

- Issue: https://github.com/JeremyCoto/shipyard-playground/issues/18
