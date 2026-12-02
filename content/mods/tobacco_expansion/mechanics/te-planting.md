---
title: '种植与加工(水培、孵化、烘干与切丝)'
mod: tobacco_expansion
---
*适用版本: 香烟拓展(tobacco_expansion) v0.5.4.3, 前置 brewing_expansion*

烟草从种子到烟丝有两条产出线: 原版水培机按生长进度结烟叶, 酿酒拓展的种子孵化器过夜给烟叶; 收下来的烟叶先烘干再切丝, 干烟叶与烟丝在防潮盒外过夜会受潮, 受潮原料做出的烟带不可修复的瑕疵.

## 触发条件

- 入手: 烟草种子在辰子香烟商店按外环区声望供货, 基数 4 份, 声望每 20 点加 1 份(据 TobaccoShopLayout.cs:218; OuterTobaccoReputation.cs:40).
- 水培路线: 把种子、有电的电池和装水的容器放进原版水培机的对应槽位, 过夜推进生长(据 TobaccoHydroponicGuide.cs:442; TobaccoHydroponics.cs:34).
- 孵化路线: 把种子放进酿酒拓展的种子孵化器, 每台每晚的孵化份数由酿酒证书决定(据 CompanionIncubator.cs:18; zh.csv:2).
- 自然风干: 鲜烟叶在防潮盒外放满两晚自动变成受潮的干烟叶, 不需要烘干机(据 NaturalDrying.cs:9; NaturalDrying.cs:15-26).
- 返种与多年生: 拿到中级酿酒证书后水培才返还种子; 多年生基因要完成委托机上的多年生试验(据 TobaccoHydroponics.cs:12-22; SpecialCommissions.cs:43-58).
- 概率与判定: 收获按健康值拆分迷你烟叶与普通烟叶, 健康 96 以上才可能额外出一片大烟叶(据 TobaccoHydroponics.cs:135-142).

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 播种 | 种子装进原版水培机, 同时放有电电池与装水容器 | 种子被登记成 `te_tobacco_seed` 作物, 带固有基因(据 TobaccoHydroponics.cs:32-37) |
| 2. 生长 | 每夜推进一次生长进度, 按水质与矿物质结算健康值 | 生长进度 16, 每次结算用水 120 mL(据 TobaccoHydroponicGuide.cs:115-117) |
| 3. 孵化(替代路线) | 种子放进酿酒拓展的种子孵化器, 过夜产出烟叶 | 配额与耗电沿用酿酒拓展, 默认每台每晚 2 份(据 CompanionIncubator.cs:18; zh.csv:2) |
| 4. 收获 | 按健康值拆成迷你烟叶与普通烟叶, 96 以上再掷一次大烟叶 | 健康 100 时大烟叶概率 40%, 96-99 时 20%(据 TobaccoHydroponics.cs:135-139) |
| 5. 烘干 | 烘干机原料区放鲜烟叶或受潮的干烟叶、烟丝, 点开始加工 | 整批一次烘完, 耗电 6; 过夜自动烘 1 份, 同样耗电 6(据 Machines.cs:512-563; NightProcessing.cs:45) |
| 6. 自然风干 | 不烘干也行, 鲜烟叶在盒外放两晚直接变成干烟叶 | 成品带受潮状态, 切出的烟丝也受潮(据 NaturalDrying.cs:15-26) |
| 7. 切丝 | 把刀拖到干烟叶上, 按叶片尺寸产出烟丝 | 普通刀与 xuxu 小刀产出不同; 干湿状态随原料带过去(据 ToolActions.cs:285-318) |
| 8. 存放 | 干烟叶、烟丝和雪茄放进防潮盒, 过夜不受潮 | 盒内鲜烟叶暂停自然风干, 已有潮湿与瑕疵保留(据 NightProcessing.cs:80; zh.csv:517) |

规则要点:

- 种子的固有基因是复杂基因组Ⅱ与不育Ⅹ; 种子上的食用标签会被清掉, 烟叶不是食物(据 TobaccoHydroponics.cs:35-36; TobaccoHydroponics.cs:69-72).
- 商店出售的种子按酿酒规则再抽两个基因: 一正一负 60%, 双正 20%, 双负 20%(据 TobaccoSeedStrains.cs:345-371; TobaccoHydroponicGuide.cs:148-150).
- 中级酿酒证书(`certificate_issued_1`)解除初始不育并开放返种; 非多年生植株每轮返 1 颗种子, 繁育力强会更多(据 TobaccoHydroponics.cs:12-22; TobaccoHydroponics.cs:143-146; zh.csv:468).
- 水培收成按健康值分配: 健康不超过 15% 时全是迷你烟叶, 16-30% 时迷你占 70%, 31-50% 时占 30%, 51% 以上不出迷你(据 TobaccoHydroponicGuide.cs:128-133).
- 大烟叶每轮最多 1 片, 占 1 份产量; 健康 100 时概率 40%, 96-99 时 20%, 低于 96 不出(据 TobaccoHydroponics.cs:135-139; zh.csv:462).
- 烘干机只收鲜烟叶、受潮的干烟叶和受潮烟丝; 干燥的干烟叶与烟丝放不进去(据 Machines.cs:495-510).
- 烘干走整批事务: 成品区放不下整批就既不扣电也不扣料(据 Machines.cs:531-561).
- 切丝产出随叶片尺寸与刀变化: 普通干烟叶 1 份、巨大干烟叶 4 份, xuxu 小刀翻倍到 2 与 8; 迷你干烟叶普通刀切不动(据 Rules.cs:354-366).
- 切丝前先检查目标格位能否放下全部烟丝, 放不下只弹提示, 烟草不消耗(据 ToolActions.cs:307-314; zh.csv:231).
- 只要不在防潮盒内, 干烟叶与烟丝每过一夜就置为受潮; 鲜烟叶则改为推进自然风干(据 NightProcessing.cs:76-90).
- 受潮是成品瑕疵的来源: 用受潮烟丝卷出的烟带不可修复的瑕疵, 价值降低 30%(据 Machines.cs:379; Items.cs:409).
- 多年生试验要求交齐 17 种盖 xuxu 外环公司印章的完好真品烟, 无时间限制; 交齐后种子才能使用多年生基因(据 SpecialCommissions.cs:43-58; zh.csv:452).

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 种子价格 | 20 | 否 | 据 ItemDefinitions.cs:9 |
| 烟叶 / 干烟叶 / 烟丝价格 | 25 / 35 / 10 | 否 | 据 ItemDefinitions.cs:10-16 |
| 大烟叶 / 迷你烟叶价格 | 25 / 25 | 否 | 据 ItemDefinitions.cs:11-12 |
| 水培生长进度 | 16 | 否 | 据 TobaccoHydroponicGuide.cs:115 |
| 每次结算用水 | 120 mL | 否 | 据 TobaccoHydroponicGuide.cs:116 |
| 适宜矿物质浓度 | 0.75-2.25% | 否 | 据 TobaccoHydroponicGuide.cs:117 |
| 基础收成 | 2 片 | 是, 受模块与基因影响 | 据 zh.csv:461; TobaccoHydroponics.cs:34 |
| 大烟叶概率 | 健康 100 时 40%, 96-99 时 20% | 否 | 据 TobaccoHydroponics.cs:135 |
| 迷你烟叶占比 | 15% 以下 100%, 16-30% 70%, 31-50% 30%, 51% 以上 0% | 否 | 据 TobaccoHydroponicGuide.cs:128-133 |
| 固有基因 | 复杂基因组Ⅱ、不育Ⅹ | 多年生试验可解除不育 | 据 TobaccoHydroponics.cs:35-36 |
| 商店种子随机基因 | 一正一负 60%, 双正 20%, 双负 20% | 否 | 据 TobaccoSeedStrains.cs:345-371 |
| 孵化配额 | 每台每晚默认 2 份 | 是, 初 / 中 / 高级证书为 5 / 7 / 18 份 | 据 zh.csv:2 |
| 烘干耗电 | 整批 6, 过夜 1 份也 6 | 否 | 据 Machines.cs:10; Machines.cs:550 |
| 烘干批量 | 点击一次烘完全部可烘原料, 过夜 1 份 | 否 | 据 Machines.cs:512-517; NightProcessing.cs:45 |
| 切丝产出 | 普通刀 1 / xuxu 小刀 2, 巨大干烟叶再乘 4 | 否 | 据 Rules.cs:354-366 |
| 迷你干烟叶切丝 | 普通刀 0, xuxu 小刀 1 | 否 | 据 Rules.cs:356-359 |
| 自然风干夜数 | 2 晚 | 否 | 据 NaturalDrying.cs:9 |
| 受潮减价 | 30% | 无法修复 | 据 Items.cs:409; Rules.cs:368-371 |
| 烘干机 / 制烟机价格 | 200 / 200 | 否 | 据 Machines.cs:16; Machines.cs:71 |
| 烘干机占格 | 3×3 | 否 | 据 Machines.cs:74 |
| 防潮盒价格与占格 | 750, 3×2 | 否 | 据 MoistureBox.cs:9; MoistureBox.cs:38 |
| 防潮盒每页容量 | 12×12 格, 最多 5 页 | 是, 用原版储物舱扩容套件 | 据 MoistureBox.cs:11; MoistureBox.cs:39; zh.csv:517 |
| 种子供货基数 | 4 份, 每 20 点声望 +1 | 否 | 据 OuterTobaccoReputation.cs:40 |

## 相关物品

- [[te_tobacco_seed]] —— 烟草种子, 带复杂基因组Ⅱ与不育Ⅹ, 中级证书后可返种.
- [[te_tobacco_leaf]] —— 普通烟叶, 烘干后进入切丝.
- [[te_tobacco_leaf_small]] —— 迷你烟叶, 健康差时产量占比高.
- [[te_tobacco_leaf_large]] —— 大烟叶, 健康 96 以上才有概率出.
- [[te_dry_tobacco]] —— 干烟草, 切丝的主料.
- [[te_dry_tobacco_small]] —— 迷你干烟叶, 只有 xuxu 小刀切得动.
- [[te_dry_tobacco_large]] —— 巨大干烟叶, 切出 8 份烟丝, 也是雪茄茄衣.
- [[te_tobacco_shred]] —— 烟丝, 制烟机的原料, 过夜容易受潮.
- [[te_xuxu_knife]] —— xuxu 小刀, 切丝产出翻倍且能切迷你干烟叶.
- [[te_tobacco_dryer]] —— 烘干机, 3×3, 整批烘一次耗电 6.
- [[te_moisture_box]] —— 防潮盒, 每页 12×12 格, 保护干烟叶、烟丝与雪茄.
- [[te_tobacco_hydroponic_guide]] —— 香烟水培手册, 记录水培用量、收成与基因规则.

## 相关页面

- [制烟与雪茄](te-cigarettes.html) —— 烟丝与卷烟纸进去, 香烟和雪茄出来, 含果味提取液与公司标签.
- [鉴定系统](te-inspection.html) —— 受潮留下的瑕疵怎么被检查出来, 真伪与贴牌怎么分辨.
- [商店与委托](te-commissions.html) —— 种子、机器与防潮盒的购买渠道, 以及委托对真品的要求.
- [酿酒拓展](../mods/brewing_expansion.html) —— 必需前置, 提供孵化器、电池与证书体系.
- [香烟拓展](../mods/tobacco_expansion.html) —— mod 导航页, 其余机制线从这里进入.
