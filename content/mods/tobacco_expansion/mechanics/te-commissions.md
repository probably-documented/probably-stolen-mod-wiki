---
title: '商店与委托(辰子商店、外环区委托机与印章)'
mod: tobacco_expansion
---
*适用版本: 香烟拓展(tobacco_expansion) v0.5.4.3, 前置 brewing_expansion*

香烟的两个出货口都在外环区: 夜间的辰子香烟商店按声望供货, 桌上的外环区委托机每天刷新 6 个烟酒委托; 委托给信用点、声望与种子, 每周做满 7 个还能拿到下一枚公司印章, 四枚印章收齐后开放多年生试验.

## 触发条件

- 商店开放: 外环区声望高于 -60 才能进辰子香烟商店, 它是夜间的打烊后地点(据 TobaccoShop.cs:8; TobaccoShop.cs:209-216; OuterTobaccoReputation.cs:44).
- 委托接取: 外环区声望高于 -80 才能接新委托, 同时最多 5 个进行中(据 OuterTobaccoReputation.cs:46; Orders.cs:120-127).
- 委托机: 桌上的外环区委托机独立运作, 不需要辰子在场, 也不需要展示灯牌(据 OrderTerminal.cs:242-314; zh.csv:159).
- 访客: 展示香烟灯牌后, 辰子每天到访, 另按天数轮换一位烟贩(据 Visitors.cs:163-166; Visitors.cs:344-361).
- 特殊委托: 一周内完成 7 个委托, 委托机出现下一枚印章的特殊委托; 四枚收齐后出现多年生试验(据 SpecialCommissions.cs:60-93; SpecialCommissions.cs:43-58).
- 概率与判定: 每日委托稀有度按 60 / 90 两个切点抽, 商店每天有 20% 概率触发九折活动(据 GameplaySettings.cs:49; TobaccoShop.cs:381).

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 进店 | 夜间前往辰子香烟商店, 柜台按固定布局陈列设备与耗材 | 声望不高于 -60 时商店不开放(据 TobaccoShop.cs:209-216; TobaccoShopLayout.cs:67-238) |
| 2. 补货 | 每天首次进店按声望重排货架: 设备固定, 种子、针管、盒装纸按声望加量 | 声望每 20 点加 1 件, 负声望会减量(据 TobaccoShop.cs:293-357; OuterTobaccoReputation.cs:34-42) |
| 3. 买设备 | 烘干机、制烟机、水培机、电池、滤芯、净水器、药片、书、灯牌、印章机、防潮盒 | 待购商品挂原版商店的加价特性(据 TobaccoShopLayout.cs:67-194; TobaccoShop.cs:269) |
| 4. 看委托 | 打开委托机, 左侧列表是当日可接委托, 点笑脸看详情 | 每天 6 个: 第 1 个保底, 其后 2 个烟类、3 个酒类(据 OrderGeneration.cs:125-132; OuterTobaccoReputation.cs:48-58) |
| 5. 接取 | 点接取委托, 进入待完成列表并锁定奖励种子 | 接满 5 个后按钮变暗; 逾期未完成的委托直接失败(据 Orders.cs:112-155; Orders.cs:56-64) |
| 6. 交货 | 选中待完成委托, 点从库存提交, 在清单里勾选合格货品 | 每件单独列出估值与位置, 默认勾选估值最低的(据 OrderSubmission.cs:95-115) |
| 7. 验收 | 提交时按真实状态核对: 真品、烟况完好, 酒类按委托人门槛 | 拾荒客与星际客的酒至少 3 分, 其余委托人与特殊委托至少 5 分(据 OrderLine.cs:28-43; GameplaySettings.cs:67-80) |
| 8. 领奖 | 交满后在委托机点领取奖励, 信用点与声望立即到账 | 种子与印章送到柜台, 放不下的保留待领取(据 OrderRewards.cs:88-162) |
| 9. 特殊委托 | 一周做满 7 个后, 接同行发布的 5 件同档烟酒委托 | 奖励印章、5 声望与 4 颗种子, 不发信用点(据 SpecialCommissions.cs:60-93; GameplaySettings.cs:65) |
| 10. 印章 | 把印章放进印章机任一槽位并激活, 再把印章机拖到香烟上 | 同时只能激活一枚, 印章与印章机都不消耗(据 StampMachine.cs:139-204; zh.csv:75) |

规则要点:

- 每日委托的固定结构是 3 烟 3 酒: 第 0 槽是保底单, 要求 4 包基础烟或 2 包任意凡间风味烟, 首次交货后锁定其中一条路线(据 OrderGeneration.cs:134-159; zh.csv:424).
- 稀有度切点是 60 与 90: 普通 60%、稀有 30%、珍稀 10%; 稀有及以上只出一条需求, 数量 2-4(据 OrderGeneration.cs:163-166; OrderGeneration.cs:178-190).
- 稀有与珍稀的烟类委托有 25% 概率点名收雪茄, 数量等于稀有度(1 或 2 支); 流浪汉不会发布雪茄委托(据 GameplaySettings.cs:43-45; OrderGeneration.cs:180-190; OrderGeneration.cs:9-12).
- 委托奖励 = 已提交货品的真实估值总和 + 固定加成; 普通 300、稀有 500、珍稀 800, 分别给 5 / 3 / 2 天期限与 4 / 6 / 10 颗种子(据 OrderRewards.cs:92-114; GameplaySettings.cs:58-63).
- 每完成一个委托加 5 点外环区声望; 特殊委托不发信用点, 但同样给 5 点声望与 4 颗种子(据 OrderRewards.cs:106-111; GameplaySettings.cs:41; GameplaySettings.cs:65).
- 提交时按剩余数量扣货, 支持分批; 已完成未领取的委托到期后自动结算, 逾期未完成的不退货也不额外扣声望(据 OrderSubmission.cs:22-66; Orders.cs:65-70; zh.csv:187).
- 一次性贴牌不影响委托估值: 估值只看实际真伪、实际瑕疵与原公司档位, 贴牌只是表面标签(据 OrderCatalog.cs:118-130; OrderLine.cs:38-42).
- 特殊委托每周一次机会: 完成数按 7 天一周统计, 失败后本周不再重发, 下周重新做满 7 个才会再出(据 SpecialCommissions.cs:9-19; SpecialCommissions.cs:60-72; Orders.cs:56-64).
- 四枚印章对应凡间、远来、情思、遗光四档, 每枚要求 5 件该档的烟或酒; 四枚收齐后出现的多年生试验要求 17 种香烟各 1 包, 全部盖 xuxu 外环公司印章且烟况完好(据 SpecialCommissions.cs:74-91; SpecialCommissions.cs:45-57; zh.csv:452).
- 商店供货随声望走: 烟贩每次带的包数是 3 + 声望档, 辰子的贴牌是 5 + 声望档, 种子与针管是 4 + 声望档, 盒装纸是 4 + 声望档(据 OuterTobaccoReputation.cs:34-42).
- 烟贩的货按风味档抽: 无证书时约 81% 凡间、15% 远来、3% 情思、1% 遗光, 连续没出高档会略微提高高档概率(据 VendorOddsRules.cs:7-13).
- 烟贩的赝品与瑕疵是概率货: 上层烟贩前半批必为赝品, 下层 80%、暗巷 50%; 瑕疵率下层 40%、其余 20%; 另有 30% 概率带一次性贴牌(据 Visitors.cs:486-500).
- 顾客识破与贴牌惩罚: 识破赝品或瑕疵扣 2 点声望, 识破一次性贴牌扣 10 点; 委托按真实估值结算, 贴牌抬不了价(据 RegionalInspection.cs:179-184; Overlabels.cs:191-203).
- 在辰子处买卖的声望收益单次最多 10 点, 批量交易共用这个上限(据 ChenziTradeReputation.cs:17; ChenziTradeReputation.cs:21-30).
- 商店每天有 20% 概率举行当天九折活动, 效果是把售价压低 10%, 地图卡片会显示优惠(据 TobaccoShop.cs:381; zh.csv:480).

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 商店开放门槛 | 外环区声望高于 -60 | 否 | 据 OuterTobaccoReputation.cs:44 |
| 委托接取门槛 | 外环区声望高于 -80 | 否 | 据 OuterTobaccoReputation.cs:46 |
| 每日委托数 | 6, 即 3 烟 3 酒 | 是, 声望不高于 -60 时只给 1 个 | 据 OuterTobaccoReputation.cs:48-58; OrderGeneration.cs:125-132 |
| 进行中委托上限 | 5 | 否 | 据 Orders.cs:11; Orders.cs:120-127 |
| 委托稀有度概率 | 普通 60%、稀有 30%、珍稀 10% | 否 | 据 GameplaySettings.cs:49; OrderGeneration.cs:163-166 |
| 委托期限 | 普通 5 天、稀有 3 天、珍稀 2 天 | 否 | 据 GameplaySettings.cs:58-63 |
| 委托固定加成 | 300 / 500 / 800 | 否 | 据 GameplaySettings.cs:58-63 |
| 委托种子数 | 4 / 6 / 10 | 否 | 据 GameplaySettings.cs:58-63 |
| 每单声望奖励 | 5 | 否 | 据 GameplaySettings.cs:41; OrderRewards.cs:106-111 |
| 酒类最低品质 | 拾荒客与星际客 3 分, 其余 5 分 | 否 | 据 GameplaySettings.cs:67-80 |
| 雪茄委托概率 | 稀有及以上 25%, 数量等于稀有度 | 否 | 据 GameplaySettings.cs:43-45; OrderGeneration.cs:180-190 |
| 保底委托内容 | 4 包基础烟, 或 2 包任意凡间风味烟 | 二选一, 首次交货锁定 | 据 OrderGeneration.cs:134-159 |
| 特殊委托要求 | 5 件同档烟酒, 3 天内交齐 | 否 | 据 SpecialCommissions.cs:74-91; GameplaySettings.cs:65 |
| 特殊委托奖励 | 印章 + 5 声望 + 4 颗种子, 0 信用点 | 否 | 据 GameplaySettings.cs:65; OrderRewards.cs:92 |
| 特殊委托解锁条件 | 一周内完成 7 个委托 | 否 | 据 SpecialCommissions.cs:60-72 |
| 多年生试验要求 | 17 种香烟各 1 包, 全部盖 4 级印章 | 否 | 据 SpecialCommissions.cs:45-57 |
| 商店贴牌供货 | 5 + 声望档 | 否 | 据 OuterTobaccoReputation.cs:19; OuterTobaccoReputation.cs:38 |
| 商店种子与针管供货 | 4 + 声望档 | 否 | 据 OuterTobaccoReputation.cs:15; OuterTobaccoReputation.cs:40 |
| 商店盒装纸供货 | 4 + 声望档 | 否 | 据 OuterTobaccoReputation.cs:9; OuterTobaccoReputation.cs:42 |
| 烟贩包数 | 3 + 声望档 | 否 | 据 OuterTobaccoReputation.cs:17; OuterTobaccoReputation.cs:36 |
| 烟贩货物档位 | 凡间 81%、远来 15%、情思 3%、遗光 1% | 否 | 据 VendorOddsRules.cs:7-13 |
| 烟贩赝品率 | 上层前半批必赝, 下层 80%, 暗巷 50% | 否 | 据 Visitors.cs:491 |
| 烟贩瑕疵率 | 下层 40%, 其余 20% | 否 | 据 Visitors.cs:494 |
| 烟贩带贴牌概率 | 30% | 否 | 据 Visitors.cs:496-500 |
| 一次性贴牌价格 | 10 / 25 / 60 / 120 | 否 | 据 GameplaySettings.cs:31 |
| 商店折扣事件 | 每天 20% 概率, 售价 -10% | 否 | 据 TobaccoShop.cs:381 |
| 辰子交易声望上限 | 单次 10 | 否 | 据 ChenziTradeReputation.cs:17 |
| 印章机价格与占格 | 50, 1×2 | 否 | 据 StampMachine.cs:46; StampMachine.cs:56-59 |
| 印章机槽位 | 4 个, 同时激活 1 枚 | 否 | 据 StampMachine.cs:65-72; StampMachine.cs:139-148 |
| 印章/贴牌数量 | 4 枚永久印章、4 档一次性贴牌 | 否 | 据 StampMachine.cs:25-30; Overlabels.cs:20-27 |

## 相关物品

- [[te_tobacco_sign]] —— 香烟灯牌, 放进展示柜才会招来辰子与烟贩.
- [[te_producer_stamp_machine]] —— 印章机, 4 个槽位, 把激活的印章盖到香烟上.
- [[te_producer_stamp_1]] —— 帕斯泰尔公司印章, 0% 加减价, 特殊委托奖励.
- [[te_producer_stamp_2]] —— 远日点星际印章, +20% 加减价.
- [[te_producer_stamp_3]] —— 开普勒印章, +40% 加减价.
- [[te_producer_stamp_4]] —— xuxu 外环公司印章, +80%, 多年生试验要求这枚.
- [[te_disposable_producer_label_1]] —— 帕斯泰尔一次性贴牌, 辰子每天按声望带货.
- [[te_disposable_producer_label_2]] —— 远日点星际一次性贴牌.
- [[te_disposable_producer_label_3]] —— 开普勒一次性贴牌.
- [[te_disposable_producer_label_4]] —— xuxu 外环公司一次性贴牌.
- [[te_tobacco_seed]] —— 商店耗材之一, 声望越高供得越多.
- [[te_rolling_paper_box]] —— 盒装卷烟纸, 商店按声望供货.
- [[te_cigarette_regular]] —— 基础香烟, 保底委托的两种交法之一.
- [[te_cigar]] —— 雪茄, 稀有及以上委托有概率点名收.

## 相关页面

- [制烟与雪茄](te-cigarettes.html) —— 委托收的香烟与雪茄怎么做出来, 公司加减价怎么算.
- [鉴定系统](te-inspection.html) —— 委托要求的真品与烟况完好怎么验, 识破后的惩罚明细.
- [种植与加工](te-planting.html) —— 种子、烘干机与防潮盒在这条线上用掉.
- [酿酒拓展](../mods/brewing_expansion.html) —— 外环区声望、酒类委托与联动种子都来自它.
- [香烟拓展](../mods/tobacco_expansion.html) —— mod 导航页, 其余机制线从这里进入.
