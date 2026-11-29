# 《重組世界 Rebuild World》翻譯任務入口

收到續譯 Goal 或「往下繼續」時，第一個工作指令讀取當批續作點，然後直接執行 [續作](TRANSLATION_TASK.md#續作) 的待辦。

```sh
awk '/^## 續作點$/{active=1; next} active && /^## /{exit} active && NF{print; found=1} END{if (!found) exit 1}' files/rebuild_world_translation/進度.md
```

進度追問簡短回報後接著做。環境啟動時等待就緒，有進行中的任務就續作。沒有任務時，環境通知毋須回應。

## Git Commit Guidelines

### Format

Follow Conventional Commits 1.0.0: `<type>(<scope>): <description>` (scope optional).

Types: feat, fix, docs, style, refactor, perf, test, build, ci, chore, revert.

### Message rules

- Write in English, imperative mood, lowercase type and scope.
- Subject ≤ 72 chars, no trailing period.
- Describe the actual change, not the task request. Avoid vague subjects like "update" or "fix bug".
- Add a body when the motivation or details are not obvious. Separate subject, body, and footer with blank lines.
- Mark breaking changes with `!` and a `BREAKING CHANGE:` footer.
- Never fabricate issue references or test results.

### Workflow

- Check `git status` and `git diff` before staging; review staged changes before committing.
- One logical change per commit; split unrelated changes.
- Never commit unrelated user modifications, secrets, credentials, or temp files.
- Run relevant tests before committing. Never bypass Git hooks.
- Never amend, rebase, or force-push without explicit permission.
- Normal pushes to `origin/work/reader-updates` are authorized. Translation batches that pass the checks in [TRANSLATION_TASK.md](TRANSLATION_TASK.md) may be fast-forwarded into `main` and pushed to `origin/main`. All other remote pushes require explicit permission.
