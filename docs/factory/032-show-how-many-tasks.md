# Build note: Show how many tasks are left today

Issue #32, round 1.

The simulated model client recorded this note instead of implementing the change, so every
stage of the factory (gate, reviews, approval, pull request) can be exercised without calling a
model.

## Scope

Next to the task list heading, show a small count of the tasks that are still open today, so it is clear at a glance how much work remains before the end of th…

## Checks

`bash factory/checks.sh` must pass on the branch.

## Links

- Issue: https://github.com/JeremyCoto/shipyard-playground/issues/32
