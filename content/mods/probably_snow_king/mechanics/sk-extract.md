---
title: 果实萃取
mod: probably_snow_king
---

*适用版本：奶茶拓展：深空冰城（probably_snow_king）v3.0.53*

果实萃取是深空冰城的第一道工序：把果实、奶酪、汽水一类原料投进原版水罐，用柠檬锤把味道压进水里，得到带浓度的萃取液；再把水罐往空瓶装水上倒，按浓度和配方当场做成饮品。它决定了后面每一杯饮品的浓度、品质与成本（据 README:28-38；据 FruitIntoWater.cs:205）。

## 触发条件

- 触发时机：柠檬锤与水罐交互一次即萃取，没有读条、冷却或耗电（据 FruitIntoWater.cs:2547-2564）。
- 前置条件：水罐里有待萃取原料，且罐里有液体（据 FruitIntoWater.cs:1376-1383）。
- 前置条件：默认要求水罐装满，装满阈值为 2999 ml；可在设置里关闭「萃取需要水罐装满液体」（据 FruitIntoWater.cs:193、2764-2768；据 Core.cs:330）。
- 前置条件：水罐与水罐里的原料都必须已购买（已拥有）（据 FruitIntoWater.cs:2389-2398、2559）。
- 前置条件：水罐的过滤器槽必须为空，否则提示先取出过滤器（据 FruitIntoWater.cs:2552-2557）。
- 概率与判定：萃取本身没有随机；品质的「+1 分」会在结算时掷一次 50% 优良 / 50% 精品（据 FruitIntoWaterQuality.cs:68、129-151）。

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 投料 | 把原料拖到原版水罐上，每拖一次消耗 1 件，记进罐内的待萃取清单 | 只接受水罐；空罐也可以先放料再装水（据 FruitIntoWater.cs:2578-2584、2626-2629；据 Core.cs:334） |
| 2. 装水 | 水罐装到接近满，默认要满 2999 ml 才能萃取 | 可关闭该要求，只要有液体就能萃取（据 FruitIntoWater.cs:1632-1644；据 Core.cs:330） |
| 3. 配方预检 | 检查罐里所有原料是否都属于某一个饮品配方，或至少是某个配方的子集 | 只允许「部分萃取」，不能超量，也不能跨配方拼凑；不合格就把料原样退回柜台（据 FruitIntoWater.cs:2737-2755） |
| 4. 水质记录 | 第一次萃取时读一次萃取前的水质，记为品质基础分 | 之后再加料不会重读水质（据 FruitIntoWater.cs:2770；据 FruitIntoWaterQuality.cs:548-570） |
| 5. 萃取 | 每件原料按水量的 15% 注入对应溶质；红茶额外加等量茶多酚 | 水不被消耗，只是多出溶质（据 FruitIntoWater.cs:2771-2802；据 README:509） |
| 6. 记价值 | 原料成本转成萃取液价值，随液体一起转移 | 倒出一半就带走一半价值，加水稀释不掉价值（据 FruitIntoWater.cs:2807-2812；据 README:512） |
| 7. 调配 | 把水罐往原版空瓶装水上倒，按浓度匹配配方，命中即消耗空瓶、整罐出饮品 | 每 7.5% 浓度算一份、出一杯；配方必须严格对上（据 FruitIntoWaterDrink.cs:1658-1692；据 README:34-38） |

规则要点：

- 浓度按「某种溶质的量 ÷ 液体总量」算，一件原料稳定贡献 15%，多件同种原料叠加；N 件就是 15% × N（据 FruitIntoWater.cs:133、2771；据 FruitIntoWaterDrink.cs:1213）。
- 出杯数取各原料份数的最小值，单次最多 2 杯；所以正常 15% 浓度出两杯，稀释到 7.5% 只出一杯（据 FruitIntoWaterDrink.cs:1223-1278；据 README:34-35）。
- 每杯饮品售价 =（萃取液价值 + 水的价值）× 1.2 ÷ 实际杯数 × 品质倍率；小杯再 ÷ 4（据 FruitIntoWaterDrink.cs:2501-2548）。
- 水的价值按水量折算：3000 ml 标准水 = 120¢，水质档位另有倍率（据 FruitIntoWaterDrink.cs:2388-2448；据 FruitIntoWaterQuality.cs:78、291-301）。
- 任一配方原料低于 15% 浓度就扣分，且品质封顶「标准」；全部原料都低于 15% 时扣得更多（据 FruitIntoWaterDrink.cs:1336-1368）。
- 红茶只能用一份：同一水罐不能放第二罐红茶，已萃取过红茶的罐也不能再加（据 FruitIntoWater.cs:2596-2614）。
- 倒水时如果罐里还有没萃取的食物，食物会自动放回柜台，方便换配方（据 README:52-53；据 Core.cs:331）。
- 用剪线钳点水罐可以把没萃取的食物夹出来（据 README:51；据 FruitIntoWater.cs:2423-2440）。
- 水罐过滤器槽里有东西时，既不能放料也不能萃取（据 README:217；据 FruitIntoWaterPitcherFilterGuardPatch.cs:21-38）。
- 酿酒拓展的整颗柠檬不能直接投罐，要用刀具切一刀，得到 2 片本模组的柠檬片（据 README:248-249；据 BrewLinkFruit.cs:42-111）。

### 操作步骤

1. 备好原版水罐（游戏本体物品，mod 不自带，据 FruitIntoWater.cs:105）、[[SnowKing_lemon_hammer]] 与想用的原料；柠檬锤开局会自动补发一把（据 LemonHammer.cs:156-213；据 README:40-41）。
2. 把原料拖进水罐，一次一件；红茶一罐只能放一罐（据 FruitIntoWater.cs:2626-2629、2596-2614）。
3. 给水罐装满水，然后拿柠檬锤点水罐完成萃取（据 README:30-32）。
4. 鼠标悬停水罐，看「内含」里的浓度百分比与品质评价，确认配方方向（据 FruitIntoWaterTooltip.cs:106-128）。
5. 把水罐往原版空瓶装水（小 / 标准 / 大）上倒；配方对得上就当场出饮品，空瓶被消耗（据 FruitIntoWaterDrink.cs:821、1658-1692）。
6. 大桶双击可拆成 4 个小杯，四杯合计等于大桶（据 README:54、220）。

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 每件原料的萃取浓度 | 15% | 否 | 据 FruitIntoWater.cs:133、2771 |
| 一份（一杯）所需浓度 | 7.5% | 否 | 据 FruitIntoWaterDrink.cs:624、1213 |
| 单次调配出杯上限 | 2 杯 | 否 | 据 FruitIntoWaterDrink.cs:1275-1278 |
| 每杯容量 | 1500 ml | 否 | 据 FruitIntoWaterDrink.cs:626 |
| 装满判定阈值 | 2999 ml | 可关「萃取需要水罐装满液体」 | 据 FruitIntoWater.cs:193、2764-2768；据 Core.cs:330 |
| 标准水基准价 | 3000 ml = 120¢ | 否 | 据 FruitIntoWaterDrink.cs:628、2416；据 FruitIntoWaterQuality.cs:78 |
| 调配加价倍率 | 1.2 | 否 | 据 FruitIntoWaterDrink.cs:504、2535 |
| 品质倍率 | 劣质 90% / 标准 100% / 优良 110% / 精品 130% | 可关「品质影响售价」 | 据 FruitIntoWaterQuality.cs:70-72；据 Core.cs:341 |
| 水质评分 | 纯水 +2 / 优质 +1 / 基础 0 / 幽灵 −1 / 铁锈与沟渠 −2 | 否 | 据 FruitIntoWaterQuality.cs:48-56、234-252 |
| 原料发霉扣分 | −1 | 否 | 据 FruitIntoWaterQuality.cs:58、607-616 |
| 品质掷骰 | 总分 +1 时 50% 优良、50% 精品 | 否 | 据 FruitIntoWaterQuality.cs:68、129-151 |
| 低浓度惩罚 | 任一原料 <15% 记 −1；全部 <15% 记 −2，等级封顶标准 | 否 | 据 FruitIntoWaterDrink.cs:1336-1368 |
| 小杯价格 | 大杯 ÷ 4 | 否 | 据 FruitIntoWaterDrink.cs:2536-2539 |
| 红茶投料计价 | 60¢ / 罐 | 否 | 据 FruitIntoWater.cs:576；据 CannedBlackTea.cs:19 |
| 盒装奶投料计价 | 14¢ / 份 | 否 | 据 FruitIntoWater.cs:576 |
| 罐装咖啡豆投料计价 | 26¢ / 份 | 否 | 据 FruitIntoWater.cs:576 |
| 可投料原料种类 | 25 种 | 否 | 据 FruitIntoWater.cs:92-97 |
| 柠檬片售价 | 15¢ | 否 | 据 BrewLinkFruit.cs:16、219-221 |
| 柠檬片占格 | 2×2 | 否 | 据 BrewLinkFruit.cs:22-24、166 |
| 柠檬锤售价 | 15¢ | 否 | 据 LemonHammer.cs:61-65 |
| 柠檬锤占格 | 1×4 | 否 | 据 LemonHammer.cs:70 |
| 酿酒拓展整颗柠檬切片产出 | 2 片 | 否 | 据 BrewLinkFruit.cs:18、45-64 |

> 每条数值都要注明来源（据 XX.cs / manifest 段 / zh.csv）。推不出来的写「待补充」，不要估算。

## 相关物品

- [[SnowKing_lemon_hammer]] —— 唯一的萃取工具，点装料的水罐即完成萃取。
- [[SnowKing_lemon]] —— 本模组的柠檬片，可投罐萃取，也是冰鲜柠檬水的材料。
- [[SnowKing_recipe_book]] —— 配方手册，列出全部配方与调配方法。
- [[SnowKing_drink_machine]] —— 饮品机，投料加水加电可跳过手动萃取直接出饮品（据 README:122）。
- [[SnowKing_canned_black_tea]] —— 红茶基底，一罐只算一份，投料计价 60¢。
- [[SnowKing_boxed_milk]] —— 盒装奶，每份等效一份原版碳酸代乳，投料计价 14¢。
- [[SnowKing_canned_coffee_bean]] —— 罐装咖啡豆，每份等效一份原版咖啡豆，投料计价 26¢。
- [[SnowKing_drink_ice_lemon]] —— 一份柠檬片就能调出的第一代饮品。

## 相关页面

- [奶茶拓展：深空冰城](../mods/probably_snow_king.html) —— mod 导航页，其余机制线从这里进入。
- [物品检索器](../search.html) —— 按名称或 ID 查本模组的饮品与原料。
