// 入口：开场（拆礼物 → 代号 + 邀请码）是唯一入口，命中 config/tenants.mjs 的租户后才注入文案并启动雪夜。
import { gate as gateCopy, tenants, resolveTenant, materializeStory } from "../config/tenants.mjs";
import { runGate } from "./gate.js";

const params = new URLSearchParams(location.search);

const tenant = await runGate({
  copy: gateCopy,
  resolve: (name, code) => resolveTenant(tenants, name, code),
  initialName: params.get("name") ?? "",
});

// 命中后清掉旧版 #c= / #demo= 片段，剧情只来自本次登录匹配到的租户
if (/[#&](c|demo)=/.test(location.hash)) {
  history.replaceState(null, "", location.pathname + location.search);
}

const story = materializeStory(tenant);

// #gift-copy 是 <template>，字段在 content 片段里，必须从 .content 取（app.js 也从这里读）
const copyTemplate = document.getElementById("gift-copy");
for (const ta of copyTemplate?.content.querySelectorAll("textarea[data-field]") ?? []) {
  const key = ta.dataset.field;
  if (key in story && story[key] != null) {
    ta.textContent = story[key];
    ta.value = story[key];
  }
}

// 界面文字交给 app.js 兜底读取（配置优先，内置默认兜底）
globalThis.__UI_STRINGS = story.ui ?? {};
if (story.ui?.pageTitle) document.title = story.ui.pageTitle.replace("{to}", story.toName ?? "");
const status = document.querySelector(".prelude [role=status]");
if (status && story.ui?.loadingText) status.textContent = story.ui.loadingText;

await import("./app.js");
