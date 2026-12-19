// 内容加载器：先读取 config/story.mjs 填充文案，再启动应用。
const story = (await import("../config/story.mjs")).default;

for (const ta of document.querySelectorAll("#gift-copy textarea[data-field]")) {
  const key = ta.dataset.field;
  if (key in story) {
    ta.textContent = story[key];
    ta.value = story[key];
  }
}

// 界面文字交给 app.js 兜底读取（配置优先，原文兜底）
globalThis.__UI_STRINGS = story.ui ?? {};
if (story.ui?.pageTitle) document.title = story.ui.pageTitle.replace("{to}", story.toName ?? "");
const status = document.querySelector(".prelude [role=status]");
if (status && story.ui?.loadingText) status.textContent = story.ui.loadingText;

await import("./app.js");
