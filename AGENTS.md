# 《重組世界 Rebuild World》翻譯任務入口

收到新的續譯 Goal 或「往下繼續」時，以這次指令啟動工作。先讀下列續作點和 [續作規則](TRANSLATION_TASK.md#續作)，接著執行待辦並存檔。上一批完成的訊息只供缺檔復原使用。進度追問屬於目前批次，簡短回報後接續執行。

```sh
sed -n '/^## 續作點$/,/^## /{ /^## 續作點$/d; /^## /q; p; }' temp/rebuild-world-book/進度.md
```

環境啟動時等待工作區就緒，有進行中的 Goal 就回到待辦。單獨收到環境通知且沒有進行中的任務時保持安靜。存下分段稿後繼續本批，驗收完成才結束 Goal。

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
