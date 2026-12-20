# 剧情状态机逆向笔记：一场雪夜迎接

> 阅读对象：`docs/app.beautified.mapped.js`（类名已还原，行号以该文件为准，仅学习用不可运行）。
> 可运行代码在 `js/app.js`（压缩版）。

## 总览：状态机

```
cover ──start──▶ intro (1.45s) ──▶ walk ──▶ gag (狐狸扑雪) ──▶ walk
                                   │
                     星星在地上      ▼
                                  pickup ──▶ inspect (可 flip 看星星背面)
                                                │ continue（音乐升为 layer1）
                                                ▼
                                              walk（携星跟随狐狸 lead/waitAhead）
                                   走到拱门 gateStop
                                                ▼
                            wish（按住许愿, wishGlow≥0.72）──▶ placing（放星）
                                                ▼
                                              finale（回眸 + 雪径微光）
                                                ▼
                                              letter（信件展开, 音乐 layer3）
                                                ▼
                            reply ──yes/wait──▶ 结局（endingMode: ask / warm）
```

状态字符串定义在场景控制器（L28986 起）：`cover / intro / walk / gag / pickup / inspect / placing / approach-base / finale / letter`。

## 意图词典（intent types）

定义于 UI 层（L424~500）发出，控制器 `_handleIntent`（L29099~29140）消费：

| 意图 | 触发方式 | 作用 |
|---|---|---|
| `start` | 封面按钮「走进雪夜」 | cover → intro，同时 `audio.start()` |
| `advance` | 轻点雪路（journey-hint 单击） | 玩家前进一步（沿路径 12%~25% 步进） |
| `holdWalk` | 按住雪路 ≥320ms（L429） | 持续行走状态 |
| `route` | 自动漫游脚本 | 按 progress 比例直接走到路径某点 |
| `pickup` | 走近星星自动触发 | 拾起星星 → inspect，`audio.chime()` + 震动 12ms |
| `flip` | 检视时点击 | 翻转星星看背面文案 starText，`audio.chime()` |
| `continue` | 检视完继续 | 星星变为携带态，狐狸进入 `scoutFirstBend`，音乐 `setLayer(1)` |
| `wish` | 按住许愿按钮/空格键 | 充能 wishGlow |
| `finish-wish` | 松手 | wishGlow≥0.72 才成功 → `_beginPlaceStar()`，`audio.placeStar()` |
| `ringBell` | 拱门铃 | `audio.chime()` |
| `foxTap` | 点狐狸 | `audio.foxBell()` + 震动 |
| `skyTap` | 点天空 | 触发流星：`shootingStar.trigger()` + 滑音 |
| `reply` | 信件结局按钮 | kind: yes/wait，震动 18/8ms，`ui.showReply(kind)` |

## 模块 1：封面 cover（UI 层 L459~466）

- 元素：`给 {toName}`（h1）+ 副标题「雪落下来了」+ 按钮「走进雪夜」+「自动漫游」
- 点击「走进雪夜」：启动音频 → 发 `start` 意图 → 封面 `inert` + 淡出

## 模块 2：开场 intro（控制器 L29086）

- 进入后 1.45 秒相机推近（`this.intro += A`），结束自动切 `walk`
- `reducedMotion` 用户直接跳过动画

## 模块 3：拾星（狐狸献星）

星星初始 `starState = "ground"` 落在雪地。狐狸行为模式（`_updateFox` L29150+）：

```
guard（蹲坐看守）──玩家靠近<2.15──▶ offer（起身献星, offerT>0.72 交还 guard）
```

玩家走到星星 2.15 距离内自动发 `pickup` → `state = "pickup"`（L29388 星星飞向手中 anchor，2 秒完成）→ `inspect`。

## 模块 4：狐狸扑雪彩蛋 gag（L29159~29175 狐狸模式链）

携星启程后狐狸先跑到第一个弯道表演彩蛋（对应文案 walkLine「抱歉，它平时不这样。」）：

```
scoutFirstBend（探路）──到达弯道──▶ snowPlay（扑雪打滚, 1.55s 周期）
     玩家观看 ≥1.25s ──▶ peek（抬头回望玩家）──1.1s──▶ comeback（归队带路）
```

玩家状态同步进 `gag`（L29081：progress≥0.245 触发），观看后回到 `walk`。

## 模块 5：检星 inspect

- 星星悬停在"手"前（`hands.visible`），可拖动环视、`flip` 翻面
- 星星背面文案来自配置 `starText`（"今晚的星星，只为你一个人亮。"）
- `continue` 后狐狸 `scoutFirstBend`，音乐升 layer1（加铺底）

## 模块 6：携星随行 walk·carried

- 玩家按住/轻点前进，狐狸 `lead`（前方带路）与 `waitAhead`（走远就坐等，>2.65m 触发）交替
- 狐狸始终沿路径偏移 0.64 侧行走；progress>0.91 转 `arrive` 到拱门位 `gateFox`
- 到达拱门 `_atGate()`（距 gateStop<0.26）→ 提示变「按住许愿」

## 模块 7：许愿 + 放星 wish / placing

- 按住充能 `wishGlow`，松手时 ≥0.72 才成功（失败要重新按）
- 成功：`_beginPlaceStar()`（L29078）——星星从手中飞到拱门底座 `placeSpot`，`audio.placeStar()` 三连琶音（A4→E5→A5），震动 16ms

## 模块 8：终幕 finale（L29415~29433）

- 相机后拉（`pullbackT`），收信人角色 `recipient` 出现站在拱门下
- 0.45s 后 `audio.trailShimmer()`（C5-E5-G5-C6 慢琶音），一路脚印与爪印泛起微光（`prints.applyShimmer`）
- 拉镜完成后 → `letter`，音乐 `setLayer(3)`（低音变奏层），`ui.showLetter(config)`

## 模块 9：信件 letter + 结局 reply

- 信封展开（CSS keyframes `envelope-arrive` / `unfold`），信正文支持 `{to}/{from}/{activity}` 模板替换
- 结局由配置 `endingMode` 决定：
  - `ask`：按钮 yesLabel「我愿意」/ waitLabel「让我想想」→ `reply` 意图 → `ui.showReply(kind)`
  - `warm`：无告白按钮，温柔收下
- `reply` 时信件状态即时处理（L29039 旁路队列）

## 自动漫游脚本 Kp()（L29550~29596）

无交互预览用的时间轴脚本（52.8 秒完整流程）：

```
0.4s start → 2s advance → 4.8s pickup → 8.6s flip → 11.5s continue
→ route: 13.2s(0.25) / 25.2s(0.45) / 32s(0.65) / 38.8s(0.84) / 44.8s(1.0)
→ 52.8s wish → 54.4s finish-wish
```

复用提示：把 Kp 的意图表换成你自己的时间轴，就能给任何 Three.js 交互场景做"自动演示模式"。

## 内置的两套版本（L171~210）

| 字段 | 版本一 hC | 版本二 qh |
|---|---|---|
| 收信人 | 春春 | 阿宁 |
| 寄信人 | sii | 林屿 |
| 活动 | 一起去看跨年的灯 | 去河边放一次灯 |
| endingMode | ask（告白邀请） | warm（温柔收下） |
| theme | snow-night 雪夜暖金 | aurora-pine 极光松林 |

- `Vh = {...hC}` 是默认版；`qh` 是完整第二版（不同文案、不同结局、不同视觉主题）
- 开幕分流后，命中 `config/tenants.mjs` 的租户文案由 `js/loader.js` 在启动前注入，覆盖模板默认值
- 另有隐藏 **studio 编辑模式**：`?studio=1` 打开编辑器，`?studio=preview` 预览（无 `#gift-copy` 模板时启用，见 UI 构造器 L422 附近）

## 音效 ↔ 剧情映射（模块 js/modules/audio/soundtrack.mjs）

| 剧情时刻 | 音效方法 | 合成方式 |
|---|---|---|
| 走进雪夜 | `start()` 背景乐 | 五声音阶拨弦序列器，1.08s/拍 |
| 拾起星星 / 翻星星 / 门铃 | `chime()` | A5+E6 FM 铃铛 |
| 点狐狸 | `foxBell()` | G6+C7 |
| 点天空 | `shootingStar()` | A6→E6→C6 下行滑音 |
| 放置星星 | `placeStar()` | A4→E5→A5 琶音 |
| 终幕微光 | `trailShimmer()` | C5-E5-G5-C6 慢琶音 |
| 行走 | `footstep()` | 噪声脉冲（狐狸 1.5 倍速更轻） |
| 许愿进度 | `wishTick(n)` | C 大调五声上行 |

## 复用清单

1. **剧情状态机骨架**：`queueIntent` 队列 + `switch(intent.type)` 消费 + `update(dt)` 时间轴推进——任何点击推进式 3D 叙事都能套用
2. **狐狸 AI 模式链**：guard/offer/scout/snowPlay/peek/comeback/lead/waitAhead/arrive——一只 NPC 动物的完整行为树，带"等玩家"与"表演彩蛋"
3. **自动漫游脚本**：意图时间轴 → 演示模式/录屏模式
4. **震动反馈**：`navigator.vibrate` 毫秒数随剧情重要性分级（8/12/16/18）
5. **音乐分层**：`setLayer(0..3)` 随剧情推进加厚编曲
