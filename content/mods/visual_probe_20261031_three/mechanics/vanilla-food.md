---
title: '食物与饮品（分类、进食与交易）'
mod: visual_probe_20261031_three
---
*适用版本：Vanilla Food Expansion（visual_probe_20261031_three）v0.3.10*

把原版食物体系补满的一包物品：123 条定义按原版类型标签注册，进食和酒精都沿用原版流程；mod 自己接管的只有两处，冰箱的冷藏判定，以及食物商贩报价时的替换。

## 触发条件

- 注册时机：启用后由 `OnModItemDirectoryInit` 一次性注册，注册失败会卸掉补丁并抛错（据 ItemModule.cs:32-59）。
- 冷藏：冰箱 `IsChillable` 的 Postfix 只在原版判定为 false 时接手，把物品自己声明的 `Chill` 当作结果（据 ChillablePatch.cs:5-10）。
- 交易替换：只挂在拾荒者、小偷、杂货这几类顾客的进货入口上，不改动游戏的全局掉落表（据 VendorSpawning.cs:76-99）。
- 退役：定义照常注册，但 `SpawnWeight` 恒为 0，抽签时直接落选，也没有调试生成入口（据 ItemDef.cs:43-53；据 ItemModule.cs:38-49）。
- 概率与判定：替换是否发生由计数平衡决定，抽中哪件由权重决定，扩展饮品另有一层 1% 的判定（据 BalancePolicy.cs:11-22；据 NpcOrdinaryPool.cs:8-19）。

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 读定义 | 每件物品按定义建出工厂并注册进物品目录 | 95 条本体加 27 条扩展饮品加 1 块桂花糕（据 ItemCatalog.cs:18；据 ItemCatalog.cs:2008） |
| 2. 定名字与价格 | 名称、描述先查 zh.csv，查不到回退英文；价格直接写进 `unitValue` | 风味文本统一留空（据 ItemCatalog.cs:2054-2058） |
| 3. 定类型 | `Types` 逐项 `SetGameItemType` | 一件物品可同时是 FOOD、TREAT、BREVAGE（据 ItemCatalog.cs:2059-2063） |
| 4. 定进食方式 | 有酒精走 `ConsumableHelper.InitAlcohol`，否则走 `FoodItemHelper.InitFoodItem`（热量、罐头、肉） | 酒精等级 1 到 4（据 ItemCatalog.cs:2064-2071） |
| 5. 定外形与音效 | 贴图按 Key 从 mod 资源取，形状按 Width x Height 全格填满 | 音效分玻璃、铝罐、罐头、纸盒四种（据 ItemCatalog.cs:2076-2098） |
| 6. 摆上货架 | 顾客带着原版 FOOD、BREVAGE 来报价时，按 1:1 换成 mod 物品 | 只换未装袋、数量为 1 的原版物品（据 VendorSpawning.cs:401-490） |
| 7. 抽哪一件 | 非扩展饮品按权重抽；非专门顾客有 1% 改从扩展饮品里抽 | 专门顾客（农民一类）不参与这 1%（据 NpcOrdinaryPool.cs:10-19） |
| 8. 失败回退 | 替换物放不上桌就销毁，重放一次原版报价 | 不会吞掉顾客的购买（据 VendorSpawning.cs:501-560） |
| 9. 读档修正 | 三格形状、能量块形状、桂花糕的类型在载入后被还原 | 旧存档的形状是 3×2、2×2（据 ItemCatalog.cs:2102-2212） |

规则要点：

- 平衡是「不超过原版」：mod 物品的数量少于原版时才继续替换，相等时掷硬币，多于原版就停手（据 BalancePolicy.cs:11-22）。
- 农民、泥炭客这类顾客每次来访只掷一次是否接受 mod 物品，命中率 10%；同一批里不会反复替换（据 FarmerVisitPolicy.cs:13-29）。
- 农民来访另有 35% 概率多摆一袋营养果面粉，且农民池里已经把面粉本身排除，避免同一件重复出现（据 VendorSpawning.cs:302-360；据 VendorSpawning.cs:398-402）。
- 酒精物品的抽取权重乘 1.18，所以酒在货架上比同权重的料理更容易出现（据 ItemDef.cs:43-53）。
- 桂花糕是唯一只有 `LUXURY_ITEM` 一个标签的物品，价格 519，载入后会被强制改回只有 `LUXURY_ITEM`（据 CakeItemDefinition.cs:16-20；据 ItemCatalog.cs:2108-2114）。
- 五件带 `HOUSEHOLD_GOOD` 的配料读档后会重新补上配料标签，否则会被原版当成普通食物（据 ItemCatalog.cs:2118-2125）。
- 退役物品仍在名册里、Wiki 也照收，但正常途径拿不到，只能从旧存档带来（据 ItemCatalog.cs 各条 `Retired = true`）。

### 类型标签

| 标签 | 件数 | 含义 |
| --- | --- | --- |
| FOOD | 101 | 可进食，带热量 |
| TREAT | 101 | 原版的「零食」分类 |
| BREVAGE | 59 | 饮品，可饮用 |
| PROCESSED_FOOD | 34 | 加工食品，合成肉与速食居多 |
| ALCOHOL | 21 | 含酒精，等级 1 到 4 |
| SUBSTANCE | 21 | 与酒精同批标注，属于嗜好品 |
| HOUSEHOLD_GOOD | 5 | 配料类，面粉、人造黄油、调味料 |
| LUXURY_ITEM | 2 | 桂花糕与礼盒版波本 |

（据 ItemCatalog.cs 与 AdditionalDrinkCatalog.cs 各条 `Types`；件数按导出数据统计）

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 注册定义 | 123 条（95 + 27 + 1），另加 2 张名片 | 否 | 据 ItemCatalog.cs:18；据 ItemCatalog.cs:2008；据 ItemModule.cs:69 |
| 退役物品 | 12 条 | 否 | 据 ItemCatalog.cs 各条 `Retired = true` |
| 上架替换比例 | 1:1，mod 件数不超过原版 | 否 | 据 VendorSpawning.cs:435-449 |
| 抽取权重 | 1 到 12，酒精再乘 1.18 | 否 | 据 ItemDef.cs:43-53 |
| 扩展饮品出现率 | 1% | 否 | 据 NpcOrdinaryPool.cs:8-18 |
| 农民替换命中率 | 10% | 否 | 据 FarmerVisitPolicy.cs:15 |
| 农民额外面粉 | 35% | 否 | 据 VendorSpawning.cs:325-329 |
| 物品价格范围 | 15 到 519（名片另算） | 否 | 据 ItemCatalog.cs 各条 `Value` |
| 热量范围 | 0 到 1400 | 否 | 据 ItemCatalog.cs 与 AdditionalDrinkCatalog.cs 各条 `Calories` |
| 可冷藏件数 | 71 条声明 `Chill` | 否 | 据 ItemCatalog.cs 与 AdditionalDrinkCatalog.cs 各条 `Chill` |
| 酒精件数 | 21 条，等级 1 到 4 | 否 | 据 ItemCatalog.cs 与 AdditionalDrinkCatalog.cs 各条 `AlcoholLevel` |
| 饮品件数 | 59 条 `IsDrink` | 否 | 据 ItemCatalog.cs 与 AdditionalDrinkCatalog.cs 各条 `IsDrink` |
| 桂花糕价格 | 519 | 否 | 据 CakeItemDefinition.cs:16 |

## 相关物品

- [[visual_probe_20261031_three.buck_a_slice]] —— 最便宜的一档速食，19 元 450 卡，2×3。
- [[visual_probe_20261031_three.jiangnan_osmanthus_cake]] —— 唯一只有奢侈标签的点心，519 元，2×1。
- [[visual_probe_20261031_three.ingredient_nutrifruit_flour]] —— 农民多摆一袋的就是它，同时挂配料标签。
- [[visual_probe_20261031_three.ingredient_beta_wheat_flour]] —— β 小麦面粉，另一件配料。
- [[visual_probe_20261031_three.real_water_still]] —— 已退役的无气真水，仍在名册里但不会上架。
- [[visual_probe_20261031_three.real_water_sparkling]] —— 仍在售的气泡真水，1×2。
- [[visual_probe_20261031_three.drink_ext_01]] —— 金陵桂花酿，扩展饮品里较贵的一档，258 元。
- [[visual_probe_20261031_three.drink_ext_14]] —— β-谷物奶茶，扩展饮品里带热量的那类。
- [[visual_probe_20261031_three.drink_ext_05]] —— 礼盒版波本，四种标签齐全，500 元。
- [[visual_probe_20261031_three.true_juice_strawberry_pouch]] —— 袋装果汁，原版风格的 2×3。

## 相关页面

- [Vanilla Food Expansion](../mods/visual_probe_20261031_three.html) —— mod 导航页。
- [生产与经营](../sections/production-extensions.html) —— 本 mod 所在的分区。
- [安装攻略](../site/install-guide.html) —— 把 mod 放进 `Mods` 目录并在模组菜单里启用。
