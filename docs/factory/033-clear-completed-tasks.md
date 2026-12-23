# Build note: Clear completed tasks

Issue #33, round 1.

The simulated model client recorded this note instead of implementing the change, so every
stage of the factory (gate, reviews, approval, pull request) can be exercised without calling a
model.

## Scope

Add one action that removes every completed task from today's list. - Unfinished tasks stay in their current order. - The action is disabled when nothing is co…

## Checks

`bash factory/checks.sh` must pass on the branch.

## Links

- Issue: https://github.com/JeremyCoto/shipyard-playground/issues/33
