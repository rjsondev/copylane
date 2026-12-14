---
name: merge-branches
description: Merge the latest main branch into staging, uat, and develop. Use when asked to merge branches, synchronize branches, or update environment branches.
---

# Merge Branches

Synchronize remote main into the target branches in this order:

1. staging
2. uat
3. develop

## Workflow

### 1. Pre-flight checks

- Run `git status`.
- Stop if there are staged, unstaged, or untracked changes.
- Run `git fetch origin`.
- Verify all required remote branches exist.
- Record the original branch.

### 2. Update main

- Run `git checkout main`.
- Run `git pull --ff-only origin main`.
- Stop if either command fails.

### 3. Process each target branch

For each branch in the defined order:

1. Checkout the target branch.
2. Pull its latest changes using `git pull --ff-only origin <branch>`.
3. Merge main using `git merge --no-ff origin/main`.
4. If conflicts occur, stop and report conflicting files.
5. Verify the merge using `git status` and `git log`.
6. Ask the user for confirmation before pushing.
7. Push using `git push origin <branch>`.
8. Verify the remote branch is synchronized.
9. Proceed to the next branch only after successful verification.

### 4. Final verification

- Fetch remote updates.
- Verify all processed branches are synchronized.
- Restore the original branch if safe.
- Report the final Git status.

## Safety Rules

- Execute commands sequentially.
- Never skip a target branch.
- Never force push.
- Never use `git reset --hard`.
- Never discard user changes.
- Never resolve conflicts automatically.
- Stop immediately when a command fails.
- Never push without explicit user approval.
- Never claim success without verification.

## Execution Report

Provide a summary:

| Branch | Merge | Push |
|---|---|---|
| staging | Status | Status |
| uat | Status | Status |
| develop | Status | Status |

Include errors, conflicts, and skipped operations.
