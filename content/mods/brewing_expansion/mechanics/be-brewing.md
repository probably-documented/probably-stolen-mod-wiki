---
title: '酿酒与配方（原浆、酿造桶、品质分与陈化）'
mod: brewing_expansion
---

*适用版本：酿酒拓展（brewing_expansion）v3.6.8.7*

酿造桶把原版“一瓶一瓶地酿”改成整桶批量：原料区放两份原浆、空瓶区放空酒瓶、酵母区放酵母，再往桶里加水，点一次就开始按瓶结算。两份原浆的果实 ID 决定酒款，品质分相加后均摊进每瓶酒，成酒自动收进成品区，之后可以进流年酒柜加速陈化并冰镇。

## 触发条件

- 触发时机：点桶内「开始酿造」按钮调用 `BrewingBarrel.Start`（据 BrewingBarrel.cs:152-155；据 BrewingBarrel.cs:294-300）。
- 前置条件：原料区必须正好有两份仍有剩余用量的原浆；空瓶区的空瓶数、酵母区的可用酵母数与水量都要够这一批的瓶数（据 BrewingBarrel.cs:310-320）。
- 前置条件：空瓶只认 `wine_bottle`，且必须没在发酵、没装过水、里面也没有子物品（据 BrewingBarrel.cs:76-83）。
- 概率与判定：这一批没有随机数，瓶数、酒款、品质分都由投入物直接决定；随机只发生在果实品质分那一步（据 BrewingBarrel.cs:315；据 BrewingHydroponics.cs:286-314）。
- 例外：原版发酵结果为「念何事」时保留原配方，并把发酵天数改成 4 天（据 BrewingBarrel.cs:476-484）。

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 压原浆 | 4 颗同种果实（或 1 颗巨大果）在浓缩器里压成 1 份原浆 | 一份原浆 4 次用量（据 PulpConcentrator.cs:282；据 FruitPulp.cs:9） |
| 2. 备料 | 两份原浆进原料区，空瓶进空瓶区，酵母进酵母区，水直接倒进桶里 | 四个区分别是 4×2、4×4、4×2、4×4（据 BrewingBarrel.cs:120-139） |
| 3. 启动校验 | 取两份原浆剩余用量的较小值作为瓶数，再核对空瓶、酵母与水量 | 任何一项不足都直接返回，不扣料（据 BrewingBarrel.cs:315-320） |
| 4. 逐瓶结算 | 每瓶扣两份原浆各 1 次用量、1 个空瓶、1 份酵母、750 mL 水 | 可复用酵母不消耗（据 BrewingBarrel.cs:394-407；据 BrewingBarrel.cs:454-461；据 BrewingBarrel.cs:491-498） |
| 5. 定酒款 | 两份原浆的果实 ID 交给配方表解析出酒 ID，再盖到瓶子上 | 成酒按酒 ID 换成自己的贴图与 1×4 形状（据 BrewingBarrel.cs:449；据 BarrelWine.cs:421-461） |
| 6. 定发酵天数 | 普通酒 1 天，「念何事」4 天 | 直接写 `FERMENTATION_TIME_REMAINING_INT`（据 BrewingBarrel.cs:481-484） |
| 7. 加品质分 | 两份原浆的品质分之和 ÷4 四舍五入，加到每瓶酒的分数上 | 同批酒果实加分一致（据 BrewingBarrel.cs:485-490） |
| 8. 收成品 | 睡前与醒来各跑一次收集，成品从空瓶区挪进成品区 | 成品区满了就留在瓶位区（据 BrewingBarrel.cs:241-260；据 ModEntry.cs:88-89） |
| 9. 陈化与冰镇 | 成品酒进流年酒柜，按夜晚结算陈化天数并加冰镇 | 见下文与机器页（据 LiunianCabinet.cs:381-430） |

规则要点：

- 一批最多 4 瓶：每份新原浆只有 4 次用量，4 瓶 ×750 mL 正好是桶的 3 L 容量（据 FruitPulp.cs:9；据 BrewingBarrel.cs:105-108）。
- 原浆余量用完就被销毁，所以两份原浆用完后原料区会空出来（据 BrewingBarrel.cs:339-345）。
- 桶本身不装电池，供电只发生在相连的酒瓶打印机上（据 BrewingBarrel.cs:120-139；据 BrewingBarrel.cs:231-239）。
- 水质不洗白：原水里的毒性与快感会跟着酒走，进桶时用 `WineChemistry.Retain` 保留（据 BrewingBarrel.cs:490；据 zh.csv `be_large_brewing_barrel_guide_body`）。
- 桶里已有发酵中或已完成的瓶子、或成品区还没清空时，不接受下一批（据 BrewingBarrel.cs:306-310）。
- 成酒会同时带上 `ALCOHOL`、`SUBSTANCE`、`LUXURY_ITEM` 三个类型，价值按酒 ID 的基础价重算（据 BarrelWine.cs:448-457）。

### 配方解析顺序

| 顺序 | 规则 | 结果 |
| --- | --- | --- |
| 1 | 两份都是赞赞果 | 100k 订阅纪念酒（据 BarrelWine.cs:145-148） |
| 2 | 命中 16 组指定双果组合（不分左右） | 对应组合酒，如桂花+荔枝→桂荔荔、星尘莓+茉莉花→梦见电子羊（据 BarrelWine.cs:149-212） |
| 3 | 两份是同一种果实 | 16 种单酿之一，如辣椒×2→辣椒酒（据 BarrelWine.cs:213-254） |
| 4 | 命中 34 组不分左右的常规双果组合 | 对应双果酒，如小麦+水稻→故穗（据 BarrelWine.cs:255-390） |
| 5 | 其余组合 | 按两份果实里最高的稀有度兜底：遗光→余烬、情思→错付、远来→异调、凡间→杂酿（据 BarrelWine.cs:410-419） |

### 单果酒与价格

| 果实 | 酒 | 基础价 |
| --- | --- | --- |
| 辣椒／水稻／小麦／苦艾草／花椒／柠檬／黄葡萄／甘蔗／黄瓜 | 同名酒（辣椒酒、米酒、啤酒……） | 115 |
| 荔枝／茉莉花／青提 | 荔枝酒、夜香浮雪、霜凝青提 | 220 |
| 桂花／杨梅 | 桂魄流金、绛珠凝露 | 380 |
| 虚空李／星尘莓 | 坠羽晨雾、余光未冷 | 880 |
| 珍妮莫罗 | 洁瓣余息 | 180 |
| 中秋月桂 | 玉兔衔桂 | 815 |

（据 BarrelWine.cs:22-39；据 BarrelWine.cs:67-72；据 BarrelWine.cs:249-252）

- 兜底酒的基础价：杂酿 80、异调 115、错付 220、余烬 460（据 BarrelWine.cs:68-71）。
- 组合酒从 115 到 1200 不等，星尘挽歌是最贵的一档；「念何事」不在配方表里，只有原版发酵给出时才会出现（据 BarrelWine.cs:56-67；据 BrewingBarrel.cs:476-484）。

### 手册与配方解锁

- 《酿酒手册》分 8 章：失败手札、凡间单酿、凡间双穗、远来之酿、远凡交汇、双远合酿、情思手记、遗光残页；每章是一张配方纸（据 BrewingManualRecipes.cs:180-267；据 RemainingItems.cs:99-106）。
- 配方纸单价 50，持有手册时买到的配方会自动收录并把纸质物品销毁（据 RemainingItems.cs:99-106；据 BrewingManual.cs:68-89）。
- 手册只显示已解锁的章节，未解锁的显示为灰条（据 BrewingManual.cs:195-206）。
- 章节里每页最多 4 条配方，共 67 条常规配方（9+14+4+16+1+10+13）（据 BrewingManualRecipes.cs:106；据 BrewingManualRecipes.cs:166）。

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 酿造桶容量 | 3,000,000 mL（3 L） | 否 | 据 BrewingBarrel.cs:105-108 |
| 酿造桶价格与占格 | 售价 0（不直接出售），2×3 | 否 | 据 BrewingBarrel.cs:115；据 BrewingBarrel.cs:119 |
| 每瓶耗水 | 750 mL | 否 | 据 BrewingBarrel.cs:319 |
| 单批瓶数上限 | 4 瓶 | 否 | 据 FruitPulp.cs:9；据 BrewingBarrel.cs:315 |
| 单份原浆用量 | 4 次 | 否 | 据 FruitPulp.cs:9；据 BrewingBarrel.cs:37-39 |
| 压一份原浆 | 4 颗同种果实，或 1 颗巨大果 | 否 | 据 PulpConcentrator.cs:282；据 PulpConcentrator.cs:288-299 |
| 浓缩耗电 | 手动 0 kJ／自动每份 8 kJ | 否 | 据 PulpConcentrator.cs:19；据 PulpConcentrator.cs:301-305；据 PulpConcentrator.cs:346 |
| 原浆品质分 | 4 颗果实的品质分相加，巨大果 ×4 | 否 | 据 PulpConcentrator.cs:325-334 |
| 每瓶果实加分 | 两份原浆总分 ÷4，四舍五入 | 否 | 据 BrewingBarrel.cs:485-490 |
| 发酵天数 | 普通 1 天，「念何事」4 天 | 否 | 据 BrewingBarrel.cs:481-484 |
| 酵母消耗 | 每瓶 1 份；可复用酵母每瓶用完后放回酵母区 | 否 | 据 BrewingBarrel.cs:317-320；据 BrewingBarrel.cs:491-498 |
| 成酒占格与类型 | 1×4，ALCOHOL／SUBSTANCE／LUXURY_ITEM | 否 | 据 BarrelWine.cs:442；据 BarrelWine.cs:455-457 |
| 品质 6 分加成 | 琼浆玉液，售价 +75% | 否 | 据 zh.csv `be_manual_quality_rules`；据 BrewingWineQuality.cs:118-145 |
| 品质 7 分加成 | 云液玉髓，售价 +100% | 否 | 据 zh.csv `be_manual_quality_rules`；据 BrewingWineQuality.cs:10 |
| 流年机器陈化 | 1 + 整数部分（质量 ÷125）天 | 由酒的品质决定 | 据 zh.csv `be_liunian_ager_guide_body`；据 LiunianCabinet.cs:444-445 |
| 流年基础耗电 | 每个有效夜晚 24 kJ，整台结算 | 由模块调整 | 据 zh.csv `be_liunian_ager_guide_body`；据 LiunianCabinet.cs:432 |
| 流年模块区／存放区 | 6×20 / 20×20 | 否 | 据 LiunianCabinet.cs:106-107；据 LiunianCabinet.cs:118-119 |
| 流年价格与占格 | 5200，3×3 | 否 | 据 LiunianCabinet.cs:69；据 LiunianCabinet.cs:71 |
| 配方纸价格 | 50 | 否 | 据 RemainingItems.cs:99-106 |

## 相关物品

- [[be_large_brewing_barrel]] —— 酿造桶，整批最多 4 瓶，桶身不装电池。
- [[be_brewing_fruit_pulp]] —— 果实原浆，一份 4 次用量，带果实品质分。
- [[be_fruit_pulp_concentrator]] —— 原浆浓缩器，4 颗同种果实或 1 颗巨大果压一份。
- [[be_liunian_ager]] —— 流年酒柜，耗电加速陈化并给酒加冰镇。
- [[be_brewing_manual]] —— 酿酒手册，持有后买到的配方纸自动收录。
- [[be_recipe_2]] —— 凡间单酿，9 条单果配方。
- [[be_recipe_3]] —— 凡间双穗，14 条双果配方。
- [[be_recipe_8]] —— 遗光残页，13 条遗光果实配方。
- [[be_chili_wine]] —— 辣椒酒，最基础的凡间单酿。
- [[be_xingchen_wange_wine]] —— 星尘挽歌，组合酒里基础价最高的一档。
- [[be_wine_yeast_hentai]] —— hentai 酵母，一次性消耗品，陈年老臭酒专用。

## 相关页面

- [种植与水培](be-planting.html) —— 果实的健康值决定品质分，品质分直接进酒。
- [机器与自动化](be-machines.html) —— 酿造桶的四个仓位、打印机与传输线。
- [净水与储水](be-water.html) —— 酿酒用水的容器、滤芯与电池。
- [酿酒拓展](../mods/brewing_expansion.html) —— mod 导航页。
