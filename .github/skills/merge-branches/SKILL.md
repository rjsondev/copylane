---
name: merge-branches
description: Merge origin/main into staging, uat, and develop, with pre-flight checks and verified pushes.
---

# Merge Branches

Synchronize `origin/main` into `staging`, `uat`, and `develop`, in that order.

## Pre-flight

Before changes:

1. Record the starting branch and run `git status --short --branch`.
2. Stop for staged, unstaged, or untracked changes.
3. Run `git fetch origin --prune`.
4. Verify `origin/main`, `origin/staging`, `origin/uat`, and `origin/develop` exist.
5. Record the starting branch/commit. Pre-flight checks verify repository safety and required refs; they do not merge or push.

Stop immediately for any failed command or missing branch.

## Execution

Use one approved terminal/PowerShell call for the bounded Git workflow instead of splitting routine Git operations across repeated approval prompts. Execute sequentially:

```powershell
git switch main
git pull --ff-only origin main

foreach ($branch in @("staging", "uat", "develop")) {
  git switch $branch
  git pull --ff-only origin $branch
  git merge --no-edit origin/main
  if ($LASTEXITCODE -ne 0) { break }
}
```

Do not continue after a conflict or command failure.

## Push Approval

- An explicit merge/push request already authorizes the complete three-branch push.
- Otherwise, ask once before the first push: "Push staging, uat, and develop if all merges succeed?"
- Never ask again for each branch.
- Do not infer approval from unrelated chat or tool actions.

After approval, push and verify sequentially:

```text
git push origin <branch>
git fetch origin
git rev-list --left-right --count origin/<branch>...<branch>
```

The result must be `0<TAB>0`. If a push fails, stop; do not fall back to force push or skip branches.

## Safety

- Never force push, reset hard, discard changes, or resolve conflicts automatically.
- Never run a push without explicit approval.
- Never skip a branch after a merge/push failure.
- If conflicts occur, stop and report conflicting files.
- Restore the starting branch only after the workflow and verification finish; use `git switch <starting-branch>`.

## Report

Summarize:

| Branch | Merge | Push | Verified |
|---|---|---|---|
| staging | ... | ... | ... |
| uat | ... | ... | ... |
| develop | ... | ... | ... |

Include conflicts, failed commands, skipped operations, and final status.
