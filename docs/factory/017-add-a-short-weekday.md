# Build note: Add a short weekday label helper

Issue #17, round 2.

The simulated model client recorded this note instead of implementing the change, so every
stage of the factory (gate, reviews, approval, pull request) can be exercised without calling a
model.

## Scope

Add a helper that turns a date into its short weekday label, such as Mon or Tue, in the English locale, with a unit test for every day of the week.

## Checks

`bash factory/checks.sh` must pass on the branch.

## Links

- Issue: https://github.com/JeremyCoto/shipyard-playground/issues/17
