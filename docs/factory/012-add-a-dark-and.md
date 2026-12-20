# Build note: Add a dark and light theme toggle

Issue #12, round 2.

The simulated model client recorded this note instead of implementing the change, so every
stage of the factory (gate, reviews, approval, pull request) can be exercised without calling a
model.

## Scope

Add a toggle button to the header that switches the app between the dark and light theme. Dark stays the default, and the button needs an accessible label for …

## Checks

`bash factory/checks.sh` must pass on the branch.

## Links

- Issue: https://github.com/JeremyCoto/shipyard-playground/issues/12
