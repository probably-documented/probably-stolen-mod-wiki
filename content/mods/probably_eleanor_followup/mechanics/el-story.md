---
title: 剧情与两条分支
mod: probably_eleanor_followup
---

*适用版本：落魄千金-埃莉诺（probably_eleanor_followup）v1.0.2*

这条线接着原版埃莉诺的遭遇往下写：从 Eleanor4 的一次意外，到 Eleanor9 处被拦下并分成妓女线与纯洁线，最后两条线都汇合到她住进店里。本文按阶段说明主线怎么推进、两条分支各要做什么，以及到家时的初始状态。新家的日常互动不在本篇展开。

## 触发条件

- 触发时机：模组启用后 `ContentActive` 才生效（据 ModEntry.cs:38），主线动作都挂在本体原有的埃莉诺客户上，不需要额外道具开启。
- 前置条件：必须启用「可能是成人用品」v1.1.0 正式版（据 README 第 5 行）；小玩具的贴图是运行时向前置 mod 借的（据 AdultModHelper.cs:15-21）。
- 剧情起点前移：若存档里埃莉诺还没有任何进度（原版各进度字段均为初始值），模组会把她的剧情锚点提前 20 天，最早不早于第 1 天、最晚推到明天，方便尽早开始（据 StorylineShift.cs:5、14-29）。已经有进度的存档不会被改动（据 StorylineShift.cs:14）。
- 旧存档重置询问：设置 →「剧情」里的「旧存档首次使用时询问重置剧情」默认关闭（据 ModEntry.cs:31）；开启后，有埃莉诺进度的旧存档第一次启用本模组时会弹窗，选「是」清空剧情并在第二天重新安排原版末尾的抉择点，选「否」保留现状并不再询问；新建存档不触发（据 FirstRunPrompt.cs:54-86、169-176、README 第 22-26 行）。

## 运作流程

主线用一个 0–6 的阶段号记录，另有两个终局状态（据 ModSave.cs:99-115）：

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 0 无 | 还没进入剧情 | 模组刚装、尚未触发 |
| 1 意外 | 原版 Eleanor4 的给钱对话结束时，她把小玩具放到柜台上；走保释线（EleanorFreed）也能进剧情，但不给道具 | 据 Patch_Eleanor4_Gift.cs:8-11、Stage1Accident.cs:31-45、Patch_EleanorFreed_Stage.cs:9-24、README 第 34 行 |
| 2 自由与囚禁 | 原版 Eleanor9 被拦截，按原版抉择分流：泄露行踪走妓女线，归还或保下走纯洁线 | 据 Patch_Eleanor9_Intercept.cs:14-21 |
| 3 交易或保释 | 妓女线进入定期交易；纯洁线进入分期保释 | 两条线各有自己的循环 |
| 4 纸条 | 妓女线累计流水到 40000 后进入：捡三件堕落物资，之后收到乔吉奥的纸条 | 据 ProstituteDialogue.cs:89-98、VisitScheduler.cs:25 |
| 5 庇护 | 妓女线拿回高跟鞋并把鞋摆上展台后，她来问能不能住下 | 据 VisitScheduler.cs:76-79 |
| 6 新家 | 两条线汇合，她住进店里 | 据 ModSave.cs:823-859、HomeState.cs:60-82 |
| 90 死亡 | 纯洁线拒绝付钱，母女一起被处决 | 据 PurityClients.cs:243-249 |
| 91 悬赏 | 妓女线拒绝收留，她离开并被悬赏 | 据 ProstituteClients.cs:1228-1233 |

规则要点：

- 分流看的是本体存档里的埃莉诺抉择字段：值为 2 走妓女线，值为 1 走纯洁线，其余保持原版 Eleanor9（据 Patch_Eleanor9_Intercept.cs:14-24）。
- 两条线的第一次见面都会标记「剧情已开始」的那一天，并给玩家一瓶香水（标准款，价值 1000）（据 ProstituteClients.cs:142-152、PurityClients.cs:36-43、ClientUtil.cs:96-100、ItemRegistry.cs:27）。
- 阶段号保存在存档的 mod 数据里，读档、重进游戏后按它恢复进度；模组还带自动修复：例如妓女线交易日程丢了会重排，纯洁线保释日程丢了也会重排（据 VisitScheduler.cs:84-192）。

## 两条分支

### 妓女线：泄露出她的行踪

原版 Eleanor9 的位置换成她上门：她作为顾客出现，第一次见面会提出交易，并在对话中途把香水交给你；这次见面预算 800，偏好成人用品标签（据 ProstituteClients.cs:129-152、137-138）。见面结束即进入阶段 3，并安排第一次交易上门，间隔 3–5 天（据 ProstituteClients.cs:192-224、ClientUtil.cs:107-111）。

交易循环（据 ProstituteClients.cs:242-441）：

1. 她按日程上门，交易期间柜台锁定，对话结束后才解锁（据 ProstituteTradeGate.cs:11-32、ProstituteClients.cs:192-196）。
2. 每次的采购预算为 800 + 已成交次数 × 50（据 ProstituteClients.cs:263）。
3. 除首次外，来访会先按品类补货到柜台：目标金额 = min(4000, 600 + 250 × 当前阶段)（据 ProstituteClients.cs:517-591、StoryTuning.cs:13-17）。首次交易固定摆 8 支粉色注射器（据 ProstituteClients.cs:519-530）。
4. 累计流水（进货 + 卖出）跨过 2000 / 5000 / 8000 / 15000 / 20000 / 30000 / 40000 时会播一段阶段剧情，交易阶段（1–8）随流水提升（据 TradePhase.cs:9、37-48、ProstituteDialogue.cs:20-59）。
5. 小玩具和埃莉诺的香水都不收：把玩具或香水摆上柜台会触发专门的拒绝对话（据 ProstituteClients.cs:262、273-297、ProstituteDialogue.cs:216）。

阶段 4 到新家之间（据 VisitScheduler.cs:25-32、ProstituteClients.cs:1007-1100、DownfallLoot.cs:56-115）：

- 累计流水到 40000 后进入阶段 4，之后在她上门时的野外搜索点（垃圾场两组）里能捡到三件堕落物资，按顺序掉落：情报 → 配枪 → 狗牌，掉率约 16.83% / 16.83% / 5.41% / 1.30%（最后一项是高跟鞋），各带 10 / 10 / 30 / 80 次保底（据 DownfallLoot.cs:16-40）。
- 三件都捡到后，乔吉奥上门要钱：付 2000 信用点，5 天后他把高跟鞋送回来；不付则没有鞋（据 ProstituteClients.cs:1017-1050、1026）。
- 也可以不靠乔吉奥，等收到纸条后自己在垃圾场捡到高跟鞋（据 DownfallLoot.cs:89-113）。
- 拿到高跟鞋后，把鞋摆上店里的展台，第二天起她就会来问能不能留下（据 HomeNight.cs:232-242、VisitScheduler.cs:76-79）。答应即进入新家；拒绝则她离开并被悬赏（据 ProstituteClients.cs:1217-1233）。

### 纯洁线：把她还回去 / 保下来

原版 Eleanor9 被替换成王尔德上门：他提出可以救她，但要你先付 500 信用点；也可以选择「以后再说」或「拒绝付钱」（据 PurityClients.cs:7-78）。

- 付 500：钱当场扣除，第二天报纸登出她母亲被处决的消息，同时进入阶段 3，保释金本金 20000，7 天后开始第一次保释上门（据 PurityClients.cs:228-241、StoryTuning.cs:41-43）。
- 以后再说：7 天后他会再来，分支记为纯洁线、阶段停在 2（据 PurityClients.cs:20-30）。
- 拒绝付钱：阶段直接变成 90，第二天报纸登出母女一起被处决（据 PurityClients.cs:243-249、NewsEvents.cs:80-83）。

保释循环（据 PurityClients.cs:111-207）：

1. 每 7 天上门一次，每次可选还当前现金的 25% / 50% / 75% / 100%，实际扣除不超过剩余本金（据 PurityClients.cs:151-191）。
2. 从第二次上门起，未还清时本金按 5% 加息（计算式为 (本金 × 105 + 50) ÷ 100）（据 PurityClients.cs:130-134）。
3. 每次上门她都会捎来一张纸条，可在物品栏查看（据 PurityClients.cs:143-150、PurityNotes.cs:13）。
4. 还清后王尔德道别，她住进店里；到家时间安排在 3–5 天后（据 PurityClients.cs:193-204、209-226、ModSave.cs:851-858）。

### 新家：两条线汇合

到家后 `HomeState.Active` 才为真，日常互动（投喂、聊天、换装、协助、服务、亲密、日记、夜晚外出）从这里开始（据 HomeState.cs:60-82、README 第 38 行）。两条线的进门方式与初始状态不同：

- 纯洁线：她不是当天就到，而是 3–5 天后作为当天最后一位顾客出现，进门后有一段至少 17 句的改名对话，可以让她改口叫「主人」，拒绝则保持「店长」（据 VisitScheduler.cs:53-71、PurityArrival.cs:41-86、211-294、ModSave.cs:853）。
- 妓女线：答应收留当天就住进来，她会先问你想让她怎么称呼你；妓女线的头一晚是蜷着睡的（据 ModSave.cs:830-849、HomeState.cs:961-963）。
- 初始数值：纯洁线好感 / 健康 / 清洁都是 600、堕落 0、食物 4000、水 3 升；妓女线好感 400、堕落 100、健康 400、清洁 600、食物 2000、水 1.5 升，另有 100 点发育值随机分到五个部位（据 HomeState.cs:914-965）。妓女线还会按「收到纸条到拿到高跟鞋」之间的天数倒推一段堕落与消耗（据 HomeState.cs:987-1016）。

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 剧情锚点提前量 | 20 天 | 否 | 据 StorylineShift.cs:5 |
| 小玩具价值 | 76 | 否 | 据 ItemRegistry.cs:111 |
| 香水价值（标准 / 纯洁 / 妓女） | 1000 / 2000 / 2000 | 否 | 据 ItemRegistry.cs:27-37 |
| 妓女线首次见面预算 | 800 | 否 | 据 ProstituteClients.cs:138 |
| 交易上门预算 | 800 + 成交次数 × 50 | 否 | 据 ProstituteClients.cs:263 |
| 交易间隔 | 3–5 天 | 否（随机） | 据 ClientUtil.cs:107-111 |
| 首次交易摆货 | 8 支粉色注射器 | 否 | 据 ProstituteClients.cs:521 |
| 补货目标金额 | min(4000, 600 + 250 × 交易阶段) | 否 | 据 ProstituteClients.cs:532、StoryTuning.cs:13-17 |
| 交易阶段门槛（累计流水） | 2000 / 5000 / 8000 / 15000 / 20000 / 30000 / 40000 | 否 | 据 TradePhase.cs:9 |
| 终章门槛 | 40000 | 否 | 据 ProstituteClients.cs:253 |
| 乔吉奥要价 | 2000 | 否 | 据 ProstituteClients.cs:1019、1047 |
| 乔吉奥送鞋延迟 | 5 天 | 否 | 据 ProstituteClients.cs:1026、StoryTuning.cs:39 |
| 堕落物资掉率 | 16.83% / 16.83% / 5.41% / 1.30% | 否 | 据 DownfallLoot.cs:22-39 |
| 堕落物资保底次数 | 10 / 10 / 30 / 80 | 否 | 据 DownfallLoot.cs:23-39 |
| 王尔德救援费 | 500 | 否 | 据 PurityClients.cs:230、StoryTuning.cs:41 |
| 王尔德重访间隔 | 7 天 | 否 | 据 PurityClients.cs:25 |
| 保释金本金 | 20000 | 否 | 据 StoryTuning.cs:43、ModSave.cs:523 |
| 保释上门间隔 | 7 天 | 否 | 据 PurityClients.cs:120、201 |
| 保释金每期加息 | 5% | 否 | 据 PurityClients.cs:132 |
| 每期还款比例 | 25% / 50% / 75% / 100% | 玩家选择 | 据 PurityClients.cs:151-155 |
| 纯洁线到家延迟 | 3–5 天 | 否 | 据 ModSave.cs:853 |
| 到家初始好感 | 纯洁 600 / 妓女 400 | 否 | 据 HomeState.cs:929、952 |
| 到家初始健康 | 纯洁 600 / 妓女 400（下限 300） | 否 | 据 HomeState.cs:931、954 |
| 到家初始清洁 | 纯洁 600 / 妓女 600（下限 200） | 否 | 据 HomeState.cs:932、955 |
| 到家初始堕落 | 纯洁 0 / 妓女 100 | 否 | 据 HomeState.cs:930、953 |
| 到家初始食物与水 | 纯洁 4000 / 3 升；妓女 2000 / 1.5 升 | 否 | 据 HomeState.cs:917-934 |
| 妓女线发育池 | 100 点 | 否 | 据 HomeState.cs:956 |
| 改名对话最少句数 | 17 句 | 否 | 据 PurityArrival.cs:12、225 |
| 旧存档重置询问 | 关闭 | 设置里可改 | 据 ModEntry.cs:31 |
| 重置后抉择点 | 次日 | 否 | 据 FirstRunPrompt.cs:175 |

> 数值以当前反编译源码为准；README 只作剧情描述，两者冲突时看源码。

## 相关物品

- [[eleanor_little_toy]] —— Eleanor4 的给钱对话结束后她留下的回礼，价值 76；妓女线交易时不收。
- [[eleanor_heels]] —— 妓女线阶段 4 的关键道具，乔吉奥送回或自己捡到，摆上展台后才会触发收留。
- [[eleanor_sex_diary]] —— 新家日记，激活后打开日记界面（据 ItemRegistry.cs:135-153）。
- [[eleanor_note]] —— 纯洁线保释上门时她捎来的纸条（据 PurityClients.cs:143-150）。
- [[eleanor_downfall_intel]] —— 妓女线阶段 4 掉落的第一件堕落物资。
- [[eleanor_downfall_pistol]] —— 第二件堕落物资，从垃圾场捡到。
- [[eleanor_downfall_dogtag]] —— 第三件堕落物资，捡齐后乔吉奥会上门。
- [[eleanor_perfume]] —— 两条线第一次见面时她送的香水，价值 1000。
- [[eleanor_perfume_purity]] —— 纯洁线版本的香水，价值 2000（据 ItemRegistry.cs:30-33）。
- [[eleanor_perfume_prostitute]] —— 妓女线版本的香水，价值 2000（据 ItemRegistry.cs:35-38）。

## 相关页面

- [落魄千金-埃莉诺](../mods/probably_eleanor_followup.html) —— 本 mod 的导航页，物品与版本信息都从这里进。
