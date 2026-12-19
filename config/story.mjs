// 内容配置文件。只改这里即可换文案，无需碰代码。改完刷新页面生效。
// {activity} 会被替换成 activity 字段，{to} 和 {from} 会替换成姓名。
// endingMode: "ask" 为告白邀请，"warm" 为温柔收下。
// theme: "snow-night" 雪夜暖金 / "aurora-pine" 极光松林 / "rose-dusk" 初雪粉紫。

export default {
  toName: "春春",
  fromName: "sii",
  activity: "一起去看跨年的灯",

  letter: `嘿，终于等到你走到这里。
这只小狐狸一路跑得有点快，后来总算记得回头等你了。
其实我也一样。攒了一整年的勇气，绕了很长的路，想把这些话好好送到你面前。
世界那么大，灯火那么多，可我每次抬头，最想看到的那颗星星，还是你。
以后开心的时候，我想陪你多走一段；累的时候，也想在你身边停一会儿。
这个圣诞，愿意和我{activity}吗？
这次，换我来接你，好吗？`,

  note: "我托这只小狐狸来接你。它第一次送这么重要的礼物，可能比我还紧张。",
  starText: "今晚的星星，只为你一个人亮。",
  walkLine: "抱歉，它平时不这样。",

  endingMode: "ask",
  yesLabel: "我愿意",
  waitLabel: "让我想想",

  theme: "snow-night",

  // ============ 界面文字（全部可改，{to} 会替换成收信人姓名） ============
  ui: {
    pageTitle: "给 {to} 的一场雪夜迎接",   // 浏览器标签页标题
    loadingText: "正在点亮雪谷",           // 开场加载提示
    coverTitle: "给 {to}",                 // 封面主标题 / 信封抬头
    coverSubtitle: "雪落下来了",           // 封面副标题
    startButton: "走进雪夜",
    autoTourButton: "自动漫游",
    autoTourPause: "暂停漫游",
    autoTourResume: "继续漫游",
    walkHint: "轻点雪路前行",
    pickupHint: "拾起星星",
    carryHint: "提着星星出发",
    flipHint: "翻面",
    wishHint: "按住许愿",
    openLetter: "拆开这封信",
    acceptEnding: "收下这份雪夜",
    readAgain: "再读一遍",
    replayButton: "再走一遍",
    replyWarm: "你的信我收到了，谢谢你陪我走过这场雪夜。",
    copyReply: "复制回信",
    copied: "已复制",
    saveCard: "保存卡片",
    keepMoment: "留住这一刻",
    cardTitle: "圣诞纪念卡",
    downloadPng: "下载 PNG",
    cardHint: "也可长按或右键图片保存",
    backToNight: "返回雪夜",
    viewSnow: "看雪景",
    backToCollection: "返回收藏",
    // 注：分享文案（"我走完这场雪夜啦…"）与纪念卡文件名仍由程序生成，暂未开放
  },
};
