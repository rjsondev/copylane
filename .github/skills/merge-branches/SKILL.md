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
- Run `git pull origin main`.
- Stop if either command fails.

### 3. Process each target branch

For each branch in the defined order:

	- git checkout <branch>
	- git pull origin <branch>
	- git merge origin/main
	- git push origin <branch>

If conflicts occur, stop and report conflicting files. Verify the merge using `git status` and `git log`. Ask the user for confirmation before pushing. Verify the remote branch is synchronized, then proceed to the next branch only after successful verification.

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
