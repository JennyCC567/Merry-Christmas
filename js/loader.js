// 内容加载器：先读取 config/story.mjs 填充文案，再启动应用。
const story = (await import("../config/story.mjs")).default;

for (const ta of document.querySelectorAll("#gift-copy textarea[data-field]")) {
  const key = ta.dataset.field;
  if (key in story) {
    ta.textContent = story[key];
    ta.value = story[key];
  }
}

await import("./app.js");
