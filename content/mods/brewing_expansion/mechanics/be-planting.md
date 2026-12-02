---
title: '种植与水培（16 种作物、巨大与迷你果实、种子孵化器）'
mod: brewing_expansion
---

*适用版本：酿酒拓展（brewing_expansion）v3.6.8.7*

酿酒拓展把 16 种作物注册进原版的水培植物表，果实按收获时的健康值分成迷你、普通、巨大三档，品质分也随之浮动。种子可以先靠四十七的商店买，再交给种子孵化器过夜成批出果；想扩产就把种子放进原版水培机，靠证书解除固有不育后自行返种。

## 触发条件

- 触发时机（孵化器）：每个夜晚结算时遍历玩家与店里所有 `be_incubator`，逐台处理输入区的种子（据 SeedIncubator.cs:101-127；据 SeedIncubator.cs:168-171）。
- 触发时机（水培）：种子放进原版水培机的输入槽；本 mod 用 Postfix 接管输入过滤与生长贴图，机器本身仍是原版水培机（据 BrewingHydroponicMachine.cs:8-19；据 BrewingHydroponicMachine.cs:27-42）。
- 前置条件：本 mod 的种子必须先由 `BrewingHydroponics.Register` 注册进 `PlantRegistry`；没注册的种子原版水培机不收，也不会显示生长贴图（据 BrewingHydroponics.cs:107-135；据 BrewingHydroponicMachine.cs:19；据 BrewingHydroponicMachine.cs:28-41）。
- 前置条件（返种）：作物默认带 `infertile` 10 级，等于不育；对应档位的酿酒证书到手后才清零，非多年生植株每轮才返 1 颗种子（据 BrewingHydroponics.cs:124-131；据 BrewingHydroponics.cs:225-232；据 BrewingHydroponics.cs:336-339）。
- 概率与判定：巨大果只在健康值 96 以上抽，100 时为 40%、96-99 时为 20%；品质分按健康值分三档抽取；迷你果占比同样看健康值（据 BrewingHydroponics.cs:324-335；据 BrewingHydroponics.cs:286-314）。

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 播种 | 种子放进原版水培机，机器按 `PlantDefinition` 消耗水与养分生长 | 本 mod 只注册植物，不新增水培机（据 BrewingHydroponics.cs:116-135） |
| 2. 生长 | 工作量、产量、耗水、养分与污染敏感度按作物档位取值 | 四档：工作量 16／24／40／56，产量 4／3／3／2（据 BrewingHydroponics.cs:64-70） |
| 3. 收获定果型 | 先按健康值把产量拆成迷你果与普通果 | 迷你果数量向下取整，其余是普通果（据 BrewingHydroponics.cs:330-335） |
| 4. 巨大果判定 | 健康 96 以上先抽一次巨大果，命中则占 1 份产量 | 每轮最多 1 颗（据 BrewingHydroponics.cs:324-329） |
| 5. 定品质分 | 每颗普通果与巨大果按健康值抽 -1／1／2 分 | 迷你果不抽品质分，只能出售或当饲料（据 BrewingHydroponics.cs:343-352） |
| 6. 返种 | 已解除不育且非多年生的植株额外返 1 颗种子 | 种子继承亲本基因，热度清零（据 BrewingHydroponics.cs:336-339） |
| 7. 孵化器路线 | 种子进孵化器，夜晚按上限逐颗产出果实，原版种子一次出 2 件 | 每颗本 mod 种子出 1 个果实，并单独抽品质分（据 IncubatorRecipes.cs:41-53；据 IncubatorFruitQuality.cs:11-16） |

规则要点：

- 四档作物的档位就是证书档位：tier 1 需要初级证书、tier 4 需要顶级证书才解除不育（据 BrewingHydroponics.cs:168；据 BrewingCertificates.cs:8-10）。
- 多年生改造另有前置：要等泥泥的流年酒柜交付完成，否则本 mod 种子的 `perennial` 特性直接判为不可用（据 BrewingHydroponicGenetics.cs:10-16）。
- 巨大果与迷你果都是独立物品：巨大果价值是普通果的 4 倍、占 3×3，迷你果价值是一半、占 1×1（据 GiantBrewingFruit.cs:31-39；据 BrewingHydroponics.cs:259-266）。
- 巨大果只能进原浆浓缩器的巨大果实区，普通果要 4 颗同种才能压一份原浆（据 PulpConcentrator.cs:113；据 PulpConcentrator.cs:282）。
- 孵化器每颗种子按输入区“从上到下、从左到右”的顺序处理，产物按行找空位；某颗放不下就停在那颗，后面的种子继续留在输入区（据 SeedIncubator.cs:197-199；据 SeedIncubator.cs:232-236）。
- 孵化器不只收本 mod 的 16 种种子，还收 7 种原版种子，其中荧光莓种子产出的果实同样会抽品质分（据 IncubatorRecipes.cs:30-39）。

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 作物数量 | 16 种（4 个档位） | 否 | 据 BrewingHydroponics.cs:44-62 |
| 果实数量 | 19 种（16 种可浓缩 + 3 种特殊） | 否 | 据 BrewingFruits.cs:39-60 |
| 每档工作量 | 16／24／40／56 | 否 | 据 BrewingHydroponics.cs:64-70 |
| 每档产量 | 4／3／3／2 | 否 | 据 BrewingHydroponics.cs:64-70 |
| 每轮耗水 | 120／160／180／200 | 否 | 据 BrewingHydroponics.cs:64-70；据 BrewingHydroponics.cs:125 |
| 养分 | 150，矿物质容差 75（凡间）／50（其余档） | 否 | 据 BrewingHydroponics.cs:125 |
| 污染敏感度 | 1.0／1.25／1.25／1.5 | 否 | 据 BrewingHydroponics.cs:64-70 |
| 种子价格 | 20（凡间 9 种）／45（远来 3 种）／120（情思 2 种）／300（遗光 2 种） | 否 | 据 BrewingSeeds.cs:28-46 |
| 种子占格 | 1×2 | 否 | 据 BrewingSeeds.cs:60 |
| 果实价格 | 30／60／130／320，按档位递增 | 否 | 据 BrewingFruits.cs:39-56 |
| 果实占格 | 2×2；巨大果 3×3；迷你果 1×1 | 否 | 据 BrewingFruits.cs:92；据 GiantBrewingFruit.cs:39；据 BrewingHydroponics.cs:266 |
| 巨大果价值 | 普通果 ×4 | 否 | 据 GiantBrewingFruit.cs:36 |
| 迷你果价值 | 普通果 ÷2 | 否 | 据 BrewingHydroponics.cs:263 |
| 巨大果概率 | 健康 100 时 40%，96-99 时 20%，每轮至多 1 颗 | 否 | 据 BrewingHydroponics.cs:325 |
| 迷你果占比 | 健康 ≤15% 为 100%／16-30% 为 70%／31-50% 为 30%／≥51% 为 0% | 否（由健康值决定） | 据 BrewingHydroponicGuide.cs:157-159 |
| 品质分概率（健康 ≤55%） | -1 分 70%，1 分 30%，2 分无 | 否 | 据 BrewingHydroponics.cs:309-313 |
| 品质分概率（健康 56-85%） | -1 分 25%，1 分 45%，2 分 30% | 否 | 据 BrewingHydroponics.cs:297-308 |
| 品质分概率（健康 ≥86%） | 1 分 40%，2 分 60% | 否 | 据 BrewingHydroponics.cs:289-296 |
| 基础返种量 | 非多年生每轮 1 颗 | 由繁育力基因提高 | 据 BrewingHydroponics.cs:336-339 |
| 作物卡路里 | 20-180，迷你果 ÷2、巨大果 ×2.5 | 否 | 据 BrewingHydroponics.cs:44-62；据 BrewingHydroponics.cs:236-257；据 GiantBrewingFruit.cs:55 |
| 孵化器价格与占格 | 300，2×3 | 否 | 据 SeedIncubator.cs:55；据 SeedIncubator.cs:59 |
| 孵化器输入／输出区 | 12×12 / 12×12 | 否 | 据 SeedIncubator.cs:64-71 |
| 孵化器每夜耗电 | 12 kJ，整台每次结算只扣一次 | 否 | 据 SeedIncubator.cs:14；据 SeedIncubator.cs:245-248 |
| 孵化器每夜上限 | 无证书 2／初级 5／中级 7／高级 18／顶级 24 颗 | 否（取持有的最高档） | 据 BrewingCertificates.cs:10；据 SeedIncubator.cs:191 |
| 单颗种子产出 | 本 mod 种子 1 个果实；原版种子 2 件 | 否 | 据 IncubatorRecipes.cs:32-38；据 IncubatorRecipes.cs:50 |
| 孵化果品质概率 | 无证书 30/50/20；初级 10/60/30；中级 5/50/45；高级 0/30/70；顶级 0/0/100（-1／1／2 分） | 否 | 据 IncubatorFruitQuality.cs:7-16 |
| 酿酒证书价格 | 初级 400／中级 600／高级 900／顶级 1200 | 否 | 据 BrewingCertificates.cs:44 |

## 相关物品

- [[be_chili_seed]] —— 凡间种子，20 信用点，1×2。
- [[be_chili_fruit]] —— 凡间果实，30 信用点，可压原浆。
- [[be_chili_fruit_small]] —— 迷你果，价值 15，只能出售或当饲料。
- [[be_chili_fruit_huge]] —— 巨大果，价值 120，一颗换一份原浆。
- [[be_incubator]] —— 种子孵化器，过夜按证书档位限量出果。
- [[be_brewing_hydroponic_guide]] —— 酿酒水培手册，四页写清生长、果型、品质与返种。
- [[be_basic_cert]] —— 初级酿酒证书，解除凡间作物的固有不育。
- [[be_top_cert]] —— 顶级酿酒证书，解除遗光作物的不育并把孵化上限提到 24 颗。

## 相关页面

- [酿酒与配方](be-brewing.html) —— 收上来的果实怎么变成酒。
- [机器与自动化](be-machines.html) —— 孵化器、浓缩器与传输线的接线方式。
- [净水与储水](be-water.html) —— 水培与酿造用的水质从哪里来。
- [酿酒拓展](../mods/brewing_expansion.html) —— mod 导航页。
