---
title: '制烟与雪茄(配方、提取液、公司与雪茄)'
mod: tobacco_expansion
---
*适用版本: 香烟拓展(tobacco_expansion) v0.5.4.3, 前置 brewing_expansion*

制烟机把烟丝和卷烟纸卷成香烟, 果味提取液与药品是选放材料; 往烟纸区放一片巨大干烟叶就改走雪茄路线. 成品按风味分五档计价, 再叠加公司与一次性贴牌的加减价.

## 触发条件

- 设备: 制烟机在辰子香烟商店出售, 200 信用点, 占 3×3, 双击打开原生机器窗口(据 Machines.cs:16; Machines.cs:74).
- 通电: 电池区必须放有电的电池, 每包扣 4 点电(据 Machines.cs:78; Machines.cs:301-302).
- 原料: 烟丝区只收烟丝, 烟纸区收散装卷烟纸、盒装卷烟纸或巨大干烟叶, 提取液区收装有提取液的针管, 梦尘区收含快感或毒性的药品(据 Machines.cs:594-646).
- 成品区: 只能放香烟类成品, 放不下整包就不开工(据 Machines.cs:650-652; Machines.cs:382-385).
- 概率与判定: 制作本身没有随机, 湿原料只决定成品是否带瑕疵; 公司与贴牌决定价格, 不改配方(据 Machines.cs:379; Overlabels.cs:102-139).

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 备料 | 烟丝区放烟丝; 烟纸区放散纸或整盒卷烟纸 | 每包固定 1 份烟丝、2 张纸、4 点电(据 Machines.cs:331; Machines.cs:386; Machines.cs:382) |
| 2. 取纸 | 先用散装纸, 不够再从盒里取, 可跨多盒凑够 2 张 | 空盒保留, 取消或失败不损失盒内纸(据 Machines.cs:332-350) |
| 3. 选提取液 | 提取液区放装有提取液的针管; 不放就做基础烟 | 每包消耗 1 剂, 一包只能用一种口味(据 Machines.cs:355-364; Machines.cs:404-420) |
| 4. 选梦尘 | 梦尘区里全部含快感或毒性的药品整组并入同一包烟 | 快感与毒性按液体成分相加, 成品带化学反馈标签(据 CigaretteChemistry.cs:43-89) |
| 5. 加工 | 点开始加工或过夜自动做 1 包, 成品进成品区 | 电量、原料、空间任一不足就整批不动(据 Machines.cs:369-421; NightProcessing.cs:45) |
| 6. 定瑕疵 | 烟丝受潮时成品写成瑕疵, 检查后才显示 | 瑕疵减价 30%, 无法修复(据 Machines.cs:379; Items.cs:409) |
| 7. 雪茄分支 | 烟纸区出现巨大干烟叶时优先卷雪茄, 不消耗纸、提取液或药品 | 1 片巨大干烟叶 + 4 份烟丝 + 4 点电(据 Machines.cs:311-315; Machines.cs:437; Machines.cs:472) |
| 8. 定公司 | 默认按手工自制计价, 可贴一次性贴牌或用印章机改原公司 | 贴牌会盖掉原公司, 印章会清掉贴牌(据 ProducerLabels.cs:68-83; Overlabels.cs:102-121) |

规则要点:

- 制烟机只接收自己拥有的物品, 借用或未付款的材料放不进去(据 Machines.cs:666).
- 盒装卷烟纸满盒 8 张, 刚好够 4 包; 整盒放进烟纸区后由机器逐包取用(据 Items.cs:211; PaperBoxes.cs:25).
- 空针管直接拖到支持的普通果实上, 消耗 1 颗果实得到 1 剂, 用掉这 1 剂后针管消失(据 ToolActions.cs:146-154; State.cs:25-32).
- 针管拖到原浆上每次抽四分之一, 得到 1 剂, 每支最多抽 2 次; 抽出后剩下的半份变成"剩余原浆", 不能再回酿酒配方(据 ToolActions.cs:244-271; zh.csv:16).
- 一支针管只能装一种口味: 已有 1-3 剂时必须与管内口味相同, 空管才能换新口味(据 Rules.cs:373-388).
- 带口味的针管本身按剂数计价: 直接抽果实按果实估值计, 抽原浆按风味档位 30 / 60 / 225 / 850 计, 每剂再叠上针管的 20 基础价(据 Items.cs:577-586).
- 梦尘区收的是带 `CHEMICAL_PRODUCT_TAG`、`MEDICAL` 或 `NARCOTIC` 且快感或毒性大于 0 的物品, 整组数量一次并入(据 CigaretteChemistry.cs:29-41; CigaretteChemistry.cs:54-72).
- 17 种自制香烟分五档: 基础烟 100, 凡间 180, 远来 260, 情思 450, 遗光 900(据 GameplaySettings.cs:27; Items.cs:122; Flavor.cs:16-24).
- 公司加减价是替换关系, 不叠加: 手工自制 -20%, 帕斯泰尔 0%, 远日点 +20%, 开普勒 +40%, xuxu 外环公司 +80%(据 GameplaySettings.cs:29; ProducerLabels.cs:51-66).
- 新做出的烟默认落在 0 级公司, 也就是手工自制 -20%; 用印章机改原公司后才按对应档位计价(据 ProducerLabels.cs:36-49; ProducerLabels.cs:133-134).
- 一次性贴牌只改显示的公司与价格, 消耗 1 张; 四档售价 10 / 25 / 60 / 120, 出现概率 55% / 30% / 12% / 3%(据 GameplaySettings.cs:31-33; Overlabels.cs:29-57).
- 雪茄基础价 1050, 由 1 片巨大干烟叶做茄衣、4 份烟丝做填料; 茄衣或烟丝受潮会做出瑕疵雪茄(据 ItemDefinitions.cs:23; Machines.cs:437-470).
- 雪茄在防潮盒外累计两晚就受潮, 价值降低 30%, 烘干机不收雪茄, 无法修复(据 GameplaySettings.cs:25; NightProcessing.cs:91-100; Machines.cs:495-510).
- 雪茄没有真伪标签, 只有烟况; 真伪鉴定只覆盖 7 款果味香烟(据 Items.cs:497-504; InspectionGuide.cs:34-43).
- 只有上层区顾客与游客会把雪茄列为喜好; 下层区、拾荒客与工人的口味上限是远来(据 BuyerPreferences.cs:149-157; BuyerPreferences.cs:99-147).

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 每包消耗 | 1 份烟丝 + 2 张卷烟纸 + 4 点电 | 否 | 据 Machines.cs:331; Machines.cs:382; Machines.cs:386 |
| 制烟机价格与占格 | 200, 3×3 | 否 | 据 Machines.cs:16; Machines.cs:74 |
| 烟丝 / 卷烟纸 / 盒装卷烟纸价格 | 10 / 5 / 1 | 否 | 据 ItemDefinitions.cs:16-18 |
| 盒装卷烟纸容量 | 8 张, 够 4 包 | 否 | 据 Items.cs:211; PaperBoxes.cs:25 |
| 空针管价格 | 20 | 否 | 据 ItemDefinitions.cs:19 |
| 果实抽取 | 1 颗果实换 1 剂, 每支针管用 1 次 | 否 | 据 ToolActions.cs:148-152; State.cs:27-31 |
| 原浆抽取 | 每次四分之一, 每支针管最多 2 次 | 否 | 据 ToolActions.cs:244-258; State.cs:27-31 |
| 提取液计价 | 针管 20 + 风味档位 30 / 60 / 225 / 850 × 剂数 | 否 | 据 Items.cs:577-586 |
| 香烟价格 | 基础 100, 凡间 180, 远来 260, 情思 450, 遗光 900 | 否 | 据 GameplaySettings.cs:27; Items.cs:122 |
| 公司加减价 | 手工自制 -20%, 帕斯泰尔 0%, 远日点 +20%, 开普勒 +40%, xuxu +80% | 是, 用贴牌或印章 | 据 GameplaySettings.cs:29 |
| 一次性贴牌售价 | 10 / 25 / 60 / 120 | 否 | 据 GameplaySettings.cs:31 |
| 一次性贴牌档位概率 | 55% / 30% / 12% / 3% | 否 | 据 GameplaySettings.cs:33; Overlabels.cs:38-57 |
| 雪茄价格 | 1050 | 否 | 据 ItemDefinitions.cs:23 |
| 雪茄配方 | 1 片巨大干烟叶 + 4 份烟丝 + 4 点电 | 否 | 据 Machines.cs:437; Machines.cs:461-472 |
| 雪茄受潮夜数 | 防潮盒外 2 晚 | 否 | 据 GameplaySettings.cs:25 |
| 瑕疵减价 | 30% | 无法修复 | 据 Items.cs:409; Rules.cs:368-371 |
| 香烟占格 | 2×2 | 否 | 据 Items.cs:123 |
| 雪茄占格 | 1×3 | 否 | 据 ItemDefinitions.cs:23 |
| 梦尘区容量 | 4×4 | 否 | 据 Machines.cs:128 |
| 提取液区容量 | 2×4 | 否 | 据 Machines.cs:124 |

## 相关物品

- [[te_cigarette_machine]] —— 制烟机, 分烟丝、烟纸、提取液、梦尘与成品五区.
- [[te_tobacco_shred]] —— 烟丝, 每包用 1 份, 受潮会让成品带瑕疵.
- [[te_rolling_paper]] —— 卷烟纸, 每包用 2 张.
- [[te_rolling_paper_box]] —— 盒装卷烟纸, 满盒 8 张, 可整盒放进烟纸区.
- [[te_extract_syringe]] —— 空针管, 抽果实或原浆后变成带口味的提取液.
- [[te_partial_fruit_pulp]] —— 剩余原浆, 抽过四分之一的原浆, 只能继续抽不能酿酒.
- [[te_cigarette_regular]] —— xuxu 牌基础香烟, 不放提取液就出这一款.
- [[te_cigar]] —— 雪茄, 1050 基础价, 受潮后减价 30%.
- [[te_producer_stamp_machine]] —— 印章机, 4 个槽位, 同时激活一枚印章.
- [[te_disposable_producer_label_1]] —— 帕斯泰尔一次性贴牌, 0% 加减价.
- [[te_disposable_producer_label_4]] —— xuxu 外环公司一次性贴牌, +80% 但不抬高委托估值.
- [[te_producer_stamp_4]] —— xuxu 外环公司永久印章, 特殊委托奖励.

## 相关页面

- [种植与加工](te-planting.html) —— 烟丝与巨大干烟叶都从这条线来, 受潮也在那里发生.
- [鉴定系统](te-inspection.html) —— 真伪、烟况与贴牌三种检查, 以及被顾客识破的后果.
- [商店与委托](te-commissions.html) —— 公司贴牌与印章的来源, 以及委托对真品和烟况的要求.
- [酿酒拓展](../mods/brewing_expansion.html) —— 果实、原浆、电池与证书都由它提供.
- [香烟拓展](../mods/tobacco_expansion.html) —— mod 导航页, 其余机制线从这里进入.
