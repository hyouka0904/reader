# 翻譯交接

在現有 clone 的根目錄執行下列指令，即可讀取遠端進度，並保留手上的修改。

```sh
git fetch origin refs/heads/work/reader-updates
git show FETCH_HEAD:files/rebuild_world_translation/進度.md
```

如果原工作區遺失，重新取回工作分支。

```sh
git clone --branch work/reader-updates https://github.com/hyouka0904/reader.git
cd reader
```

從[續作點](files/rebuild_world_translation/進度.md#續作點)開始，依[翻譯規範](TRANSLATION_TASK.md)和[日繁譯名表](files/rebuild_world_translation/glossary.tsv)作業。可在新對話使用以下 Goal。

> 依照 TRANSLATION_TASK.md 執行下一批。從進度紀錄決定本批範圍，並以本批的交付結果判定 Goal 是否完成。

## 恢復本機來源

日文書籍版正文需另外備妥。中文機翻 EPUB 從自己保留的附件副本恢復，依下表命名並放入 `temp/rebuild-world-book/attachments/machine-translation/`。

| 存放檔名 | 書籍版卷名 | SHA-256 |
| --- | --- | --- |
| `14.epub` | IX 上・生死の均衡 | `7c274626152550b777de632a1d8999a8a5d3934a261b6ec4a9b6d9967fa1836f` |
| `15.epub` | IX 中・認識と信用 | `24ae7f24f3cacff4e09d31e9f43e269668a5521cd520035bf0b24370ba1ccc46` |
| `16.epub` | IX 下・不可能な攻防 | `dfebe0fd68512cf8828237864bee3b335f95ed2581e7a85118ca7c059282821a` |
