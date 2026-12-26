# Build note: Show the number of open tasks in the header

Issue #36, round 1.

The simulated model client recorded this note instead of implementing the change, so every
stage of the factory (gate, reviews, approval, pull request) can be exercised without calling a
model.

## Scope

The header should show how many tasks are still open today, for example "3 open". It updates when a task is added, completed or deleted. No other change to the…

## Checks

`bash factory/checks.sh` must pass on the branch.

## Links

- Issue: https://github.com/JeremyCoto/shipyard-playground/issues/36
