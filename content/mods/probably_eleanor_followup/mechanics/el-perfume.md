---
title: 香水与使用次数
mod: probably_eleanor_followup
---

*适用版本：落魄千金-埃莉诺（probably_eleanor_followup）v1.0.2*

埃莉诺的香水是两条线第一次见面时她送的剧情道具：装进槽位、对柜台前的客人喷一次，这位客人当次来访的买卖价格就按「神经香水」结算。瓶子本身走游戏本体的使用次数系统——共 5 次，用完不消失，每 3 个夜晚自动补回 1 次。本篇说明什么时候能喷、一次喷下去改了什么，以及次数与自动补充的具体规则。

## 触发条件

- 触发时机：香水是槽位道具，只有在柜台前站着客人（`PlayerStore.Instance.currentClientInstance` 非空）时才能激活（据 ItemRegistry.cs:67-70、79）。
- 前置条件：香水必须属于玩家（据 ItemRegistry.cs:63-66、75-78）；当前客人还没有被香水影响过，即客人的香水影响值为 0（据 ItemRegistry.cs:71、79）。
- 次数条件：剩余使用次数至少 1（据 ItemRegistry.cs:71）。
- 发放来源：妓女线第 2 阶段对话进行到第 16 句后、纯洁线王尔德首次上门第 10 句后，她把一瓶标准款香水放到柜台中间，两条线各一次（据 ProstituteClients.cs:141-151；据 PurityClients.cs:55-61；据 ClientUtil.cs:96-100）。发放时带二手标记（据 ClientUtil.cs:98）。
- 与住进店里无关：普通款在任何阶段都能对客人喷；只有升级款改价的那段补丁额外要求已经进入新家（`HomeState.Active`，即阶段 6 且分支为纯洁或妓女）（据 Patch_PerfumeBuying25.cs:10；据 HomeState.cs:60-82）。

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 喷 | 激活槽位里的香水，扣 1 次使用次数，置 `LastSprayedUpgraded`（喷的是否为两件升级款），把当前客人的香水影响设为 1，然后刷新柜台物品价格 | 据 ItemRegistry.cs:81-88 |
| 2. 结算价 | 这位客人之后在柜台买卖时，香水影响为 1 就按本体的「神经香水」特性结算：玩家买入便宜 15%，玩家卖出加价 15% | 据 Assembly-CSharp.decompiled.cs:139479-139504；据 Assembly-CSharp.decompiled.cs:200896-200906、200950-200960；据 HomeStock.cs:2158-2165 |
| 3. 过夜 | 每晚结算遍历店铺里的物品，未满 5 次的香水把补充进度加 1；进度到 3 就补 1 次并把进度清零 | 据 Assembly-CSharp.decompiled.cs:66785-66813 |
| 4. 满瓶 | 已满 5 次时不累计进度，每次过夜都把进度归零 | 据 Assembly-CSharp.decompiled.cs:66794-66800 |

规则要点：

- 一次来访只能喷一次：喷完客人的香水影响就变成 1，而激活条件要求影响值为 0，所以同一个客人没法叠加第二瓶（据 ItemRegistry.cs:71、85）。
- 香水影响只会被设成 1（神经香水），源码里没有任何地方把它设成 2（信息素香水）；因此 25% 那一档不是靠香水影响实现的，而是靠下面这条补丁（据 ItemRegistry.cs:85）。
- 升级款补丁：`ItemFeatureList.NeuroActivePerfumeBuying` 生成后，如果已在新家且上一瓶喷的是升级款，就把这一条特性的价值修正从 −15 改成 −25，显示名换成「埃莉诺的清雅香水」（纯洁线）或「埃莉诺的魅感香水」（妓女线）（据 Patch_PerfumeBuying25.cs:8-16；据 zh.csv:913-914）。
- 这条补丁只改「买入」一条特性；「卖出」那条仍是本体的 +15%。物品描述写的「25% 的买卖折扣」在卖出侧与源码不一致，以源码为准（据 Patch_PerfumeBuying25.cs:12；据 Assembly-CSharp.decompiled.cs:139479-139489）。
- 次数可以合并：同 id 的两瓶香水互相拖动时，把次数从一瓶转到另一瓶，上限 5（据 Assembly-CSharp.decompiled.cs:66667-66707；据 ItemRegistry.cs:54 的 `transferable = true`）。
- 空瓶不消失：初始化时 `destroyOnEmpty` 传的是 false，次数归零后瓶子留在原地等自动补充（据 ItemRegistry.cs:54；据 Assembly-CSharp.decompiled.cs:66728-66731）。
- 剩余次数不折算价格：`useAutoValue` 传的是 false，价值固定为 1000 / 2000，不会因为用掉几次而跌价（据 ItemRegistry.cs:54；据 Assembly-CSharp.decompiled.cs:66652-66666、66722-66727）。
- 店里自动补货不会把香水摆上柜台：三款香水都在补货黑名单里，按 id 和名称双重拦截（据 HomeStock.cs:109-111、193-207）。
- 妓女线交易时香水会被拒收，本体的自补充神经香水 `self_refilling_neuroactive_perfume` 也一样（据 ItemRegistry.cs:91-102；据 ProstituteClients.cs:283-286；据 ProstituteDialogue.cs:216-230）。
- 两件升级款在注册表里都存在，但当前源码里除了注册、名称常量与补货黑名单，没有创建或发放它们的调用；实际流程中怎么拿到升级款，待补充（据 ItemRegistry.cs:21-22、30-38；据 StoryIds.cs:41-45；据 HomeStock.cs:110-111）。

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 使用次数上限 | 5 | 否（源码硬编码） | 据 ItemRegistry.cs:54 |
| 单次消耗 | 1 次 | 否 | 据 ItemRegistry.cs:83 |
| 自动补充周期 | 每 3 个夜晚补 1 次 | 否 | 据 ItemRegistry.cs:55；据 Assembly-CSharp.decompiled.cs:66802-66808 |
| 从空瓶补满所需夜晚 | 15 个夜晚（5 次 × 3） | 否 | 据 Assembly-CSharp.decompiled.cs:66802-66808 |
| 标准款价值 | 1000 | 否 | 据 ItemRegistry.cs:27 |
| 纯洁款价值 | 2000 | 否 | 据 ItemRegistry.cs:32 |
| 妓女款价值 | 2000 | 否 | 据 ItemRegistry.cs:37 |
| 占用格数 | 2×3 | 否 | 据 ItemRegistry.cs:44 |
| 神经香水买入修正 | −15% | 否 | 据 Assembly-CSharp.decompiled.cs:139493-139504 |
| 神经香水卖出修正 | +15% | 否 | 据 Assembly-CSharp.decompiled.cs:139479-139489 |
| 升级款买入修正 | −25% | 否 | 据 Patch_PerfumeBuying25.cs:12 |
| 升级款卖出修正 | 仍为 +15%（不随升级变化） | 否 | 据 Patch_PerfumeBuying25.cs:8-16；据 Assembly-CSharp.decompiled.cs:139479-139489 |
| 同一客人可喷次数 | 1 | 否 | 据 ItemRegistry.cs:71、85 |
| 次数可否合并转移 | 可以（同 id，上限 5） | 否 | 据 ItemRegistry.cs:54；据 Assembly-CSharp.decompiled.cs:66667-66707 |
| 空瓶是否销毁 | 不销毁 | 否 | 据 ItemRegistry.cs:54；据 Assembly-CSharp.decompiled.cs:66728-66731 |
| 剩余次数是否折价 | 不折价 | 否 | 据 ItemRegistry.cs:54；据 Assembly-CSharp.decompiled.cs:66652-66666 |

> 标注 `Assembly-CSharp.decompiled.cs` 的数值来自游戏本体程序集的反编译，不是本 mod 的源码；本 mod 侧只负责调用这些接口。每条数值都注明出处，推不出的写「待补充」。

## 相关物品

- [[eleanor_perfume]] —— 剧情实际发放的标准款，价值 1000，买入 −15% / 卖出 +15%（据 ItemRegistry.cs:25-28、54-55）。
- [[eleanor_perfume_purity]] —— 纯洁线版本，价值 2000；喷出后触发 −25% 买入补丁并显示「清雅香水」，当前源码无发放入口（据 ItemRegistry.cs:30-33；据 Patch_PerfumeBuying25.cs:10-14）。
- [[eleanor_perfume_prostitute]] —— 妓女线版本，价值 2000；喷出后触发 −25% 买入补丁并显示「魅感香水」，当前源码无发放入口（据 ItemRegistry.cs:35-38；据 Patch_PerfumeBuying25.cs:10-14）。
- [[eleanor_little_toy]] —— 同一场交易里也会被妓女线拒收的私人物件，与本篇的拒收逻辑相邻（据 ProstituteClients.cs:273-297）。

## 相关页面

- [剧情与两条分支](el-story.html) —— 香水在两条线的哪一句台词后拿到，以及新家阶段的起点。
- [落魄千金-埃莉诺](../mods/probably_eleanor_followup.html) —— 本 mod 导航页，物品与版本信息从这里进。
- [物品检索器](../search.html) —— 按名称或 ID 查全站物品。
