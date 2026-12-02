---
title: '鉴定系统(真伪、烟况、贴牌与化学)'
mod: tobacco_expansion
---
*适用版本: 香烟拓展(tobacco_expansion) v0.5.4.3, 前置 brewing_expansion*

每包自制香烟同时带三重状态: 包装真伪、烟况好坏、公司标签真假. 真伪用放大镜对照鉴定手册, 烟况与贴牌在双击打开的窗口里检查; 顾客只在确认出售时才会识破, 识破会扣外环区声望并改写报价.

## 触发条件

- 真伪鉴定: 只有 7 款果味香烟(远来及以上)有独立包装与真伪状态, 基础烟与凡间风味烟恒为正品(据 Flavor.cs:14; Items.cs:508-512).
- 鉴定工具: 原版放大镜拖到这类香烟上, 打开对质面板(据 InspectionTools.cs:7-20; ToolActions.cs:209-213).
- 对照资料: 果味香烟真伪鉴定手册共 14 页, 每款两页; 每天开始时缺的手册免费发到柜台(据 InspectionGuide.cs:63-72; TobaccoManualDelivery.cs:83-105).
- 烟况: 双击自己的香烟打开烟况窗口, 再点检查烟况(据 CigaretteActions.cs:16-45; ConditionMenu.cs:18-49).
- 贴牌: 同一窗口的检查贴牌按钮, 撕掉一次性公司贴牌(据 ConditionMenu.cs:51-65; Overlabels.cs:141-159).
- 概率与判定: 50% 的烟酒喜好顾客会在到店时声明检查公司标签; 下层区顾客能识破赝品, 上层区顾客能识破瑕疵(据 GameplaySettings.cs:35; Overlabels.cs:161-171; RegionalInspection.cs:33-41).

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 放大 | 把放大镜拖到待鉴定的香烟上, 打开原版对质面板 | 面板列出盒型、字样、商标、封条、颜色五项包装问题(据 Packaging.cs:29) |
| 2. 对照 | 翻鉴定手册比对真品包装、字样、防伪标与商标细节 | 赝品随机错在盒型 0-3、字样 0-7、商标 0-1 三组上, 至少错一项(据 Items.cs:280-293) |
| 3. 判定 | 五项全对是正品, 有任一项异常就是赝品 | 赝品在售价上按 50% 计(据 Rules.cs:368-371) |
| 4. 查烟况 | 点检查烟况, 结果显示在同一窗口并随香烟保存 | 完好或瑕疵; 瑕疵减价 30%, 且不可修复(据 ConditionMenu.cs:9-49; Items.cs:409) |
| 5. 查贴牌 | 点检查贴牌, 撕掉一次性贴牌, 恢复下面的原公司与原价 | 贴牌不退回, 只影响显示公司, 不影响委托估值(据 Overlabels.cs:141-159; OrderCatalog.cs:118-130) |
| 6. 出售 | 顾客在确认出售时识破, 报价按真实状态重算 | 摆放阶段不处罚, 同一件只罚一次(据 RegionalInspection.cs:146-184) |
| 7. 化学 | 药品并进烟里后, 提示显示快感与毒性的总值与档位 | 分轻微、明显、强烈、极强与中毒、致死等文字档(据 CigaretteChemistry.cs:101-114) |
| 8. 摄入 | 有尼古丁成瘾特质时可右键自己的香烟选摄入 | 消耗一包并按原版规则缓解戒断(据 CigaretteActions.cs:7-14; zh.csv:42) |

规则要点:

- 真伪鉴定只覆盖 7 款果味香烟: 荔枝、茉莉、青提、桂花、杨梅、星尘莓、虚空李; 其余香烟没有包装真伪这个概念(据 InspectionGuide.cs:34-43).
- 赝品的五项问题分别写在 `CIGARETTE_BOX_ISSUE`、`CIGARETTE_LETTERING_ISSUE`、`CIGARETTE_LOGO_ISSUE`、`CIGARETTE_SEAL_ISSUE`、`CIGARETTE_COLOR_ISSUE` 上, 放大镜直接读这些标签(据 Packaging.cs:21-62).
- 价格是乘法关系: 赝品乘 0.5, 瑕疵乘 0.7, 两样都占就是 0.35 倍(据 Rules.cs:368-371; Items.cs:337; Items.cs:409).
- 真伪与烟况都用假条件与真条件两套: 没检查时显示"烟况未检查", 检查后才把真实结果暴露给玩家(据 Items.cs:392-410).
- 检查烟况会把结果写进 `TE_CONDITION_CHECKED`, 之后打开窗口直接显示, 不用重复检查(据 Items.cs:412-417; ConditionMenu.cs:37-49).
- 用受潮烟丝卷出的烟、在盒外放满两晚的雪茄都会带瑕疵; 雪茄没有真伪标签, 只有烟况(据 Machines.cs:379; NightProcessing.cs:91-100; Items.cs:497-504).
- 一次性贴牌只改表面公司: 撕掉后回到原公司的加减价, 贴牌本身消耗掉不退(据 Overlabels.cs:102-159).
- 顾客揭穿被标成正品的赝品或瑕疵时扣 2 点外环区声望, 每件只扣一次; 识破一次性贴牌另扣 10 点, 同一次贴牌只罚一次(据 RegionalInspection.cs:158-184; Overlabels.cs:191-203).
- 委托按真实状态估值: 香烟类货品必须实际为正品且烟况完好, 酒类改看品质分; 贴牌不会抬高估值(据 OrderLine.cs:28-43; OrderCatalog.cs:118-130).
- 化学数值来自并进烟里的药品: 每种液体的含量乘快感或致死系数后逐项相加, 再按总值给文字档(据 CigaretteChemistry.cs:11-27; CigaretteChemistry.cs:101-114).
- 鉴定手册只判断真伪; 烟况与贴牌各有独立入口, 三件事不要混着查(据 zh.csv:66; ConditionMenu.cs:72-75).

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 赝品价格倍率 | 0.5 | 否 | 据 Rules.cs:368-371; Items.cs:337 |
| 瑕疵价格倍率 | 0.7 | 无法修复 | 据 Rules.cs:368-371; Items.cs:409 |
| 瑕疵与赝品叠加 | 0.35 倍 | 否 | 据 Rules.cs:368-371 |
| 识破赝品或瑕疵的声望惩罚 | 2 点, 每件一次 | 否 | 据 RegionalInspection.cs:7; RegionalInspection.cs:182 |
| 识破一次性贴牌的声望惩罚 | 10 点, 每次贴牌一次 | 否 | 据 GameplaySettings.cs:37; Overlabels.cs:199 |
| 会声明检查公司标签的顾客比例 | 50% | 否 | 据 GameplaySettings.cs:35; Overlabels.cs:169 |
| 鉴定手册页数 | 14 页, 7 款各 2 页 | 否 | 据 InspectionGuide.cs:63-72 |
| 鉴定手册价格 | 0 | 否 | 据 InspectionGuide.cs:10 |
| 鉴定手册占格 | 2×3 | 否 | 据 InspectionGuide.cs:92-96 |
| 包装问题项数 | 5 项 | 否 | 据 Packaging.cs:29 |
| 赝品盒型错误范围 | 0-3 | 否 | 据 Items.cs:282 |
| 赝品字样错误范围 | 0-7 | 否 | 据 Items.cs:283 |
| 赝品商标错误范围 | 0-1 | 否 | 据 Items.cs:284 |
| 香烟可鉴定范围 | 远来、情思、遗光 7 款果味烟 | 否 | 据 Flavor.cs:14; InspectionGuide.cs:34-43 |
| 尼古丁摄入强度 | 3 | 否 | 据 CigaretteActions.cs:22 |
| 化学反馈档位 | 快感 6 种文字、毒性 4 种文字 | 由并入药品决定 | 据 CigaretteChemistry.cs:104-112 |

## 相关物品

- [[te_cigarette_inspection_guide]] —— 果味香烟真伪鉴定手册, 14 页对照图, 每天免费补发.
- [[te_cigarette_lychee]] —— 荔枝香烟, 有独立包装与真伪状态.
- [[te_cigarette_jasmine]] —— 茉莉香烟, 同上.
- [[te_cigarette_green_grape]] —— 青提香烟, 同上.
- [[te_cigarette_osmanthus]] —— 桂花香烟, 同上.
- [[te_cigarette_bayberry]] —— 杨梅香烟, 同上.
- [[te_cigarette_stardust_berry]] —— 星尘莓香烟, 同上.
- [[te_cigarette_void_plum]] —— 虚空李香烟, 同上.
- [[te_cigar]] —— 雪茄, 没有真伪标签, 只有烟况.
- [[te_disposable_producer_label_1]] —— 一次性贴牌, 检查贴牌会撕掉它.
- [[te_tobacco_shred]] —— 烟丝, 受潮后卷出的烟带不可修复瑕疵.

## 相关页面

- [制烟与雪茄](te-cigarettes.html) —— 瑕疵从哪里来, 公司标签与一次性贴牌怎么加上去.
- [种植与加工](te-planting.html) —— 受潮与自然风干的规则, 瑕疵的源头在这条线.
- [商店与委托](te-commissions.html) —— 顾客、委托机与声望, 识破后的惩罚在这里结算.
- [物品检索器](../search.html) —— 按物品 ID 查 17 种香烟的完整数据.
- [香烟拓展](../mods/tobacco_expansion.html) —— mod 导航页, 其余机制线从这里进入.
