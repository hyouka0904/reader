# 《重組世界》書籍版續譯

## 續作

1. 從 [進度.md](files/rebuild_world_translation/進度.md) 的「續作點」開始。第 14–16 分卷依序為 IX 上、IX 中、IX 下。開始某卷前，確認手上有該卷書籍版日文正文。缺原文時記下缺卷及原因，停止該卷的定稿工作。
2. 有原文後，依 EPUB 閱讀順序建立該卷章節索引。每批以三章為目標，逐章抽取、翻譯並與日文核對。以 [譯名表](files/rebuild_world_translation/glossary.tsv) 為準，只查當章用到的詞。保留段序、場景分隔，以及影響人物身分、行動與因果的資訊。
3. 身分、行動者或因果有疑義時，先採最合理的讀法。把章節、段落位置、採用的讀法與理由記在進度檔一次。
4. 本批完成後，在進度檔更新交付路徑、原文核對結果、未解疑點與下一批起點。正式上架時檢查章目錄、正文載入及前後章導覽，依 AGENTS.md 提交與推送，再確認 GitHub Pages 部署並記下結果。

## 檔案與交付

- 譯名表、進度與不含正文的章節索引放在 `files/rebuild_world_translation/` 並隨工作分支推送。原始 EPUB、抽取正文及未上架工作稿放在 Git 忽略的 `temp/rebuild-world-book/`。
- `temp/rebuild-world-book/attachments/machine-translation/{14,15,16}.epub` 是中文機翻參考檔。缺原文時，可依使用者另行指定的範圍交付本機機翻校訂稿，標明來源及不確定處。
