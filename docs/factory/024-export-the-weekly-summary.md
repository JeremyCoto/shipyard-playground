# Build note: Export the weekly summary as plain text

Issue #24, round 1.

The simulated model client recorded this note instead of implementing the change, so every
stage of the factory (gate, reviews, approval, pull request) can be exercised without calling a
model.

## Scope

Add a function that exports the weekly summary as plain text, one line per day with the day name and the minutes focused, so a person can paste it into a note.…

## Checks

`bash factory/checks.sh` must pass on the branch.

## Links

- Issue: https://github.com/JeremyCoto/shipyard-playground/issues/24
