# 《重組世界 Rebuild World》翻譯任務入口

環境狀態通知只用於判斷執行條件。若有進行中的任務，環境可用後從目前待辦接續。任務已結束時，單獨收到環境通知不觸發新批次或結案回覆。

收到續譯指令（含「往下繼續」），先用下列指令取得唯一的續作點。讀取 `TRANSLATION_TASK.md` 的「續作」及本階段規則，直接執行該步。

```sh
sed -n '/^## 續作點$/,/^## /{ /^## 續作點$/d; /^## /q; p; }' temp/rebuild-world-book/進度.md
```

> 依照 TRANSLATION_TASK.md 執行下一批。從進度紀錄決定本批範圍，並以本批的交付結果判定 Goal 是否完成。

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
