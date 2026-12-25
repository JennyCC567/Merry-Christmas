// 多租户名单：开场「拆礼物 → 代号 + 邀请码」匹配到这里，再注入对应文案启动雪夜。
// 每位收信人一项，story 字段各自写全：
//   toName / fromName / activity       —— 代号（信里称呼）、署名、一起做的事（{to} {from} {activity} 会替换）
//   note                               —— 拾星时小狐狸递来的纸条
//   starText                           —— 翻开星星背面的一句话（建议 24 字以内）
//   walkLine                           —— 小狐狸扑雪时的那句悄悄话
//   letter                             —— 最终展开的信
//   endingMode / yesLabel / waitLabel  —— 结尾互动（ask 约定式提问 / warm 温柔收下）
//   theme                              —— 雪夜暖金 snow-night / 极光松林 aurora-pine / 初雪粉紫 rose-dusk
//   ui                                 —— 界面文字，只写想定制的项；没写的沿用 app.js 内置默认

// 开场固定文案（拆礼物与身份验证发生在命中的租户之前，因此不按租户区分）
export const gate = {
  kicker: "圣诞夜 · 一封雪夜来信",
  giftHint: "轻触礼物，拆开这一夜的惊喜",
  giftAria: "拆开圣诞礼物",
  formTitle: "报上代号与邀请码",
  formSub: "雪夜只为对的人亮灯",
  nameLabel: "代号",
  namePlaceholder: "你的专属代号",
  codeLabel: "邀请码",
  codePlaceholder: "四位邀请码",
  submit: "收下这份礼物",
  submitting: "雪夜里找到了…",
  empty: "代号和邀请码都要写上哦",
  notFound: "没有找到这个代号，再确认一下？",
  wrongCode: "邀请码对不上，再核对一下？",
  arrivedKicker: "雪夜认出了你",
  arrivedTitle: "给 {to}",
  arrivedSub: "灯火正在为你亮起…",
};

// 四封信的统一署名，想给某个人换称呼时改该租户的 fromName 即可
const SIGN = "Jenny";

export const tenants = [
  {
    // 妈妈 · 陪了 21 年 · 逃家小兔：离开家不是逃跑，是想去看看更远的地方；
    // 正因为家在、你在背后，才有勇气和底气面对更纷杂的世界。
    id: "runaway-bunny",
    name: "逃家小兔",
    code: "1122",
    story: {
      toName: "逃家小兔",
      fromName: SIGN,
      activity: "就当我回家吃饭了",
      note: "我托这只小狐狸先来接你。它跑得快，但每走一段都会回头等你。",
      starText: "你是我敢走远的底气。",
      walkLine: "它一跑起来就像只小兔，大概是随我。",
      endingMode: "warm",
      yesLabel: "收下这份心意",
      waitLabel: "再看一遍",
      theme: "snow-night",
      letter: `逃家小兔：
小时候你给我念《逃家小兔》，我一直记得那只想离家出走的小兔。
后来我真的成了那只小兔，离开家不是逃跑，是想去看看更远的地方。
外面的世界很纷杂，我也会迷茫、会疲惫，可一想到身后有家，有你，就又有勇气和底气往前走。
一晃二十一年。以前总嫌你唠叨，太用力紧绷，但结果总归是好的。
现在还嫌你唠叨，世界上有一种冷叫妈妈觉得你冷，但我已经能够温暖自己了。
反正已经习惯了你唠叨，想唠叨就唠叨也挺好，不想唠叨就也可以不唠叨了。
这个圣诞，{activity}。
——{from}`,
      ui: {
        loadingText: "正在点亮回家的灯",
        coverSubtitle: "回家的灯亮着",
        acceptEnding: "收下这份心意",
        replyWarm: "你的信妈收到了。圣诞快乐，回家吃饭。",
      },
    },
  },
  {
    // 爸爸 · 陪了 21 年 · 大熊：像一只冬眠的大熊，不急着追赶时代，
    // 却无论世界怎么变都守着一屋温暖——小满胜万全。
    id: "big-bear",
    name: "大熊",
    code: "1021",
    story: {
      toName: "大熊",
      fromName: SIGN,
      activity: "陪妈妈好好吃顿热腾腾的饭",
      note: "路滑，跟着它慢慢走。",
      starText: "小满胜万全。",
      walkLine: "它平时挺稳重的，今天高兴过头了。",
      endingMode: "warm",
      yesLabel: "收下这封信",
      waitLabel: "再看一遍",
      theme: "aurora-pine",
      letter: `大熊：
电话里我们不会说太多的话，所以把想说的，都交给这只小狐狸带过来了。
这个世界总催着人往前赶，你却像一只慢吞吞冬眠的大熊，不急着去争什么。
可不管外面的世界怎么变，你都稳稳地守着一屋温暖。
二十一年，你看着不怎么管我，可我每走一步，都知道身后站着你。
这个圣诞，{activity}吧。
——{from}`,
      ui: {
        loadingText: "正在扫净门前的雪",
        coverSubtitle: "门前的雪扫净了",
        acceptEnding: "收下这封信",
        replyWarm: "信收到了，写得不错。",
      },
    },
  },
  {
    // 重要的人生伙伴 · 一起过的第二个圣诞 · 小王子与小狐狸：
    // 各有旷野和轨道，却一直是彼此支持的家人和伙伴。
    id: "biem",
    name: "Biem",
    code: "0302",
    story: {
      toName: "Biem",
      fromName: SIGN,
      activity: "一起喝口热茶，交换这一年的故事",
      note: "第二个圣诞了，让这只小狐狸来接你过。",
      starText: "各有旷野，也一直是彼此的家人。",
      walkLine: "它说要露一手，不自量力了。",
      endingMode: "ask",
      yesLabel: "一起走到那时候看看",
      waitLabel: "先把今年过好",
      theme: "snow-night",
      letter: `Biem：
第二个圣诞了。去年那盏灯还亮着，今年我让它再亮一次。
谢谢你出现在我的生命里。感谢相遇，也感恩这一路的相伴。
比起小王子与玫瑰，我越来越觉得，小王子与小狐狸才是生命流动的真实模样。
我们有各自的旷野和轨道，不必时时并肩，却一直是彼此支持的家人和伙伴。
小狐狸说，真正重要的东西，眼睛是看不见的。也许是真诚的祝愿，也许是需要的时候，有一个人始终会在。
这个圣诞，{activity}。
往后的圣诞还会有很多个。那时候的我们会是什么样？
——{from}`,
      ui: {
        loadingText: "正在点亮第二盏灯",
        coverSubtitle: "又一起走到冬天",
        replyWarm: "第二个圣诞快乐，来日方长。",
      },
    },
  },
  {
    // 对象 · 在一起的第一个圣诞 · 灿：21 岁里最灿烂的一笔
    id: "can",
    name: "灿",
    code: "1009",
    story: {
      toName: "灿",
      fromName: SIGN,
      activity: "一起去看星星",
      note: "第一个圣诞，想认真一点。先让这只小狐狸替我牵你的手。",
      starText: "第一个圣诞，往后年年岁岁 岁岁年年",
      walkLine: "它平时不这样，大概是被你的帅气所迷倒了。",
      endingMode: "ask",
      yesLabel: "一个一个慢慢数",
      waitLabel: "先从今年数起",
      theme: "rose-dusk",
      letter: `灿：
还之前还不知道你为什么叫“两灿”。
但我知道你是我 21 岁里灿烂的那一笔。
有品味的你，帅气的你，“低俗”的你，能屈能伸的你，让人安心的你，还有在复杂世界里依然保持纯粹的你，都是我眼中的你。
这是我们的第一个圣诞，虽然没能见面，但 Santa 会把我的想念和 best wishes 都带到长沙给你。
这个圣诞，我们{activity}吧，这样我们就站在了同一片天空下。
以后我们还会一起走过多少个圣诞？
谁知道呢。但我知道我想和你一起去探索更复杂、更广阔的世界，也一起成为更高阶、更完满的彼此。
——{from}`,
      ui: {
        loadingText: "正在点亮第一盏灯",
        coverSubtitle: "第一个有你的圣诞",
        replyWarm: "圣诞快乐，我们来日方长。",
      },
    },
  },
];

const norm = (value) => String(value ?? "").trim().toLowerCase().replace(/\s+/g, "");

// 返回 { ok: true, tenant } 或 { ok: false, reason: "name" | "code" }
export function resolveTenant(list, name, code) {
  const n = norm(name);
  const c = norm(code);
  const hit = list.find(
    (t) => norm(t.name) === n || (t.aliases ?? []).some((alias) => norm(alias) === n)
  );
  if (!hit) return { ok: false, reason: "name" };
  if (norm(hit.code) !== c) return { ok: false, reason: "code" };
  return { ok: true, tenant: hit };
}

// 把命中租户的 story 整理成可直接注入 #gift-copy 的文案
export function materializeStory(tenant) {
  const overrides = tenant.story ?? {};
  return { ...overrides, ui: { ...(overrides.ui ?? {}) } };
}
