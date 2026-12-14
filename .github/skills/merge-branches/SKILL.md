
---
name: merge-branches
description: Safely merge origin/main into staging, uat, and develop with verification and approval.
---

# Merge Branches

Synchronize `origin/main` into `staging`, `uat`, then `develop`.

## Rules

- Run sequentially; stop on any failure.
- Never alter user changes: no stash, commit, discard, reset, or overwrite.
- Never force push or run destructive Git commands without approval.
- Never resolve conflicts automatically or continue after conflicts.
- Never push without explicit approval.
- Preserve and, when safe, restore the original branch/worktree state.
- Do not claim success without verification.

## Workflow

### 1. Pre-flight

1. Record `git branch --show-current`.
2. Run `git status --short --branch`.
3. Stop if staged, unstaged, or untracked files exist.
4. Run `git fetch origin --prune`.
5. Verify remote branches `main`, `staging`, `uat`, and `develop`; stop if any is missing.

### 2. Update main

```sh
git switch main
git pull --ff-only origin main
git rev-parse HEAD
git rev-parse origin/main
```

Stop unless both revisions match.

### 3. Process targets

For `staging`, `uat`, `develop`, in that order:

```sh
git switch <target>
git pull --ff-only origin <target>
git merge --no-ff origin/main
git status
git log -1 --oneline
git diff origin/<target>..HEAD
```

On conflicts: stop, report conflicting files, and wait. Do not resolve or abort unless instructed.

After verifying the merge, show the target and `git push origin <target>`, then ask for approval.

If approved:

```sh
git push origin <target>
git fetch origin
git rev-parse HEAD
git rev-parse origin/<target>
```

Stop unless both revisions match. Continue only after push verification.

### 4. Finish

1. Fetch origin and verify all targets equal `origin/<target>`.
2. Run `git status`.
3. Return to the original branch if it is safe.
4. Report commands, merge commits, conflicts/errors, unprocessed branches, push status, and final status.
