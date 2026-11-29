# 《重組世界 Rebuild World》翻譯任務入口

收到續譯指令或翻譯 Goal 自動續跑時，先讀進度檔首，再按目前階段查閱 [TRANSLATION_TASK.md](TRANSLATION_TASK.md) 的相關段落。下一個操作就是執行續作點（例如讀取下一段原文、驗收本批或查本批部署）。只有環境通知且沒有進行中的翻譯 Goal 時，結束此輪。

```sh
sed -n '/^## 續作點$/,/^## /{ /^## 續作點$/d; /^## /q; p; }' temp/rebuild-world-book/進度.md
```

進度檔首決定本輪範圍。完成的批次只在本段必須查前文，或本批驗收明確需要確認相鄰連結時查指定位置。恢復本批時，只從第一個缺段或未完成步驟往下做。

> 依照 TRANSLATION_TASK.md 從進度紀錄接續，完成下一批三話，以本批交付與驗收結果判定 Goal 是否完成。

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
