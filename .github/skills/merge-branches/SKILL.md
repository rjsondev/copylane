---
name: merge-branches
description: Safely synchronize origin/main into staging, uat, and develop.
---

# Merge Branches

Synchronize `origin/main` into `staging`, `uat`, and `develop`, then restore the starting branch.

## Rules

- Execute the complete workflow in one terminal call.
- An explicit merge/push request authorizes all three pushes.
- Stop on dirty worktree, missing ref, command failure, or conflict.
- Never force push, reset, discard changes, or resolve conflicts.
- Verify each push with `git rev-list --left-right --count origin/<branch>...<branch>`; both values must be `0`.
- Restore the starting branch after success or at the stop point.

## Procedure

Run pre-flight, merge, push, and verification sequentially in one PowerShell call:

```powershell
$startingBranch = git branch --show-current
$startingCommit = git rev-parse HEAD
$dirty = git status --porcelain
if ($LASTEXITCODE -ne 0 -or $dirty) { exit 2 }

git fetch origin --prune
foreach ($ref in @("main", "staging", "uat", "develop")) {
  git show-ref --verify --quiet "refs/remotes/origin/$ref"
  if ($LASTEXITCODE -ne 0) { exit 3 }
}

git switch main
if ($LASTEXITCODE -ne 0) { exit 4 }
git pull --ff-only origin main
if ($LASTEXITCODE -ne 0) { exit 5 }

foreach ($branch in @("staging", "uat", "develop")) {
  git switch $branch
  if ($LASTEXITCODE -ne 0) { exit 6 }
  git pull --ff-only origin $branch
  if ($LASTEXITCODE -ne 0) { exit 7 }
  git merge --no-edit origin/main
  if ($LASTEXITCODE -ne 0) {
    git status --porcelain=v1
    git diff --name-only --diff-filter=U
    exit 8
  }

  git push origin $branch
  if ($LASTEXITCODE -ne 0) { exit 9 }

  git fetch origin
  if ($LASTEXITCODE -ne 0) { exit 10 }
  $count = @(git rev-list --left-right --count "origin/$branch...$branch")
  if ($LASTEXITCODE -ne 0) { exit 11 }
  $tokens = ($count -join " ") -split '\s+', 3
  if ($tokens.Count -ne 2 -or $tokens[0] -ne "0" -or $tokens[1] -ne "0") { exit 12 }
}

git switch $startingBranch
git status --short --branch
```

If the script exits early, stop and restore `$startingBranch` in a final command if the checkout is safe.

## Report

| Branch | Merge | Push | Verified |
|---|---|---|---|
| staging | ... | ... | ... |
| uat | ... | ... | ... |
| develop | ... | ... | ... |
