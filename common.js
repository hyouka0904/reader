// 閱讀器共用工具。書籍版與網路版皆使用站點內的章節索引。

/** 抓檔名開頭的數字，例如 "001_第1话xxx.txt" → 1，沒有編號回傳 null。 */
function leadingNumber(name) {
  const m = name.match(/^0*(\d+)/);
  return m ? parseInt(m[1], 10) : null;
}

/** 把檔名去掉副檔名跟開頭的編號前綴，當作顯示用標題。 */
function titleFromFilename(filename) {
  let name = filename.replace(/\.txt$/i, "");
  name = name.replace(/^0*\d+[_\-.\s]*/, "");
  return name.trim() || filename;
}

function getQueryParam(name) {
  return new URLSearchParams(location.search).get(name);
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/**
 * 把某個資料夾排序好的章節清單存進 sessionStorage，
 * 讓 reader.html 可以直接拿來用，不用再讀一次索引。
 */
function cacheChapterList(folder, chapters) {
  try {
    sessionStorage.setItem(`local-chapters:${folder}`, JSON.stringify(chapters));
  } catch (e) {
    // sessionStorage 不可用就算了，不影響主要功能
  }
}

function getCachedChapterList(folder) {
  try {
    const raw = sessionStorage.getItem(`local-chapters:${folder}`);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}


// 書籍版使用隨網站發布的索引，卷內導覽不會讀取網路版同號章節。
async function fetchBookVolumes() {
  const response = await fetch("files/rebuild_world_book/volumes.json", { cache: "no-cache" });
  if (!response.ok) throw new Error("書籍版目錄載入失敗。");
  return response.json();
}

function isBookVolume(folder) {
  return folder.startsWith("rebuild_world_book/");
}

async function loadChapters(folder) {
  if (!isBookVolume(folder)) {
    if (folder !== "rebuild_world") throw new Error("找不到這個書庫。");
    const response = await fetch("files/rebuild_world/chapters.json", { cache: "no-cache" });
    if (!response.ok) throw new Error("網路版目錄載入失敗。");
    const files = await response.json();
    return files.map((name) => ({
      name,
      title: titleFromFilename(name),
      download_url: `files/rebuild_world/${encodeURIComponent(name)}`,
    }));
  }

  const volumes = await fetchBookVolumes();
  const volume = volumes.find((entry) => entry.folder === folder);
  if (!volume) throw new Error("找不到這個書籍版分卷。");

  const volumeFolder = volume.displayWith || volume.folder;
  return volumes
    .filter((entry) => (entry.displayWith || entry.folder) === volumeFolder)
    .flatMap((entry) => entry.chapters.map((chapter) => ({
      name: chapter.file,
      title: chapter.title,
      download_url: `files/${entry.folder}/${encodeURIComponent(chapter.file)}`,
    })))
    .sort((a, b) => leadingNumber(a.name) - leadingNumber(b.name));
}
