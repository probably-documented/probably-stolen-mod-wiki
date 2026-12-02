---
title: '机器与自动化（六台核心机器、传输线、供电与模块）'
mod: brewing_expansion
---

*适用版本：酿酒拓展（brewing_expansion）v3.6.8.7*

六台机器串起整条产线：种子孵化器出果、原浆浓缩器压浆、酿造桶批量发酵、两台打印机补空瓶和水瓶、流年酒柜加速陈化。机器之间的搬运靠 xuxu 传输线完成，电只从电源槽里的电池扣，每成功做完一次动作扣一次。

## 触发条件

- 触发时机（夜晚）：睡前与醒来各收集一次酿造桶成品；睡前结算种子孵化器；流年在睡前开始记账、醒来与睡前各结算一次并冰镇（据 ModEntry.cs:88-95）。
- 触发时机（手动）：桶内「开始酿造」、浓缩器「浓缩」、两台打印机的「打印」、水源补进桶里都由玩家点击或连接事件触发（据 BrewingBarrel.cs:152-155；据 PulpConcentrator.cs:163-166；据 WineBottlePrinter.cs:67-70；据 WaterBottlePrinter.cs:142-146）。
- 触发时机（传输）：传输线连上之后由一个常驻泵在每帧末检查并搬运，不需要再点（据 ConnectionPump.cs:7-10；据 MachineConnections.cs:473-486）。
- 前置条件：耗电机器必须在电源槽放一块有电的电池；酿造桶自己没有电池槽（发酵本身不耗电），桶内打印按钮花的是相连打印机的电（据 SeedIncubator.cs:153-166；据 BrewingBarrel.cs:120-139；据 BrewingBarrel.cs:231-239）。
- 概率与判定：机器动作本身不掷骰，只有孵化器出果的品质分按证书档位抽（据 IncubatorFruitQuality.cs:11-16）。

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 供电 | 电池进电源槽，机器按动作扣电，动作失败会把电退回 | 每次只结算一次，不按物品数量逐件扣（据 SeedIncubator.cs:243-260；据 PulpConcentrator.cs:342-357） |
| 2. 孵化 | 孵化器每夜按输入顺序处理种子，受证书档位限量 | 上限 2／5／7／18／24 颗（据 SeedIncubator.cs:191-207） |
| 3. 压浆 | 浓缩器把 4 颗同种果实或 1 颗巨大果压成 1 份 4 用量的原浆 | 手动免费，装电池后自动（据 PulpConcentrator.cs:282-299；据 PulpConcentrator.cs:300-305） |
| 4. 传输 | 传输线把原浆补进桶的原料区、把水补进桶里 | 目标区满就留在原处，腾出空位再传（据 MachineConnections.cs:540-590） |
| 5. 打印 | 酒瓶打印机按 4 个一批出空瓶，可从桶内按钮直接打进货架 | 每批 20 kJ，空间或电量不足不出半批（据 WineBottlePrinter.cs:14-16；据 BrewingBarrel.cs:231-239） |
| 6. 酿造 | 桶按两份原浆的余量开一批，最多 4 瓶 | 见酿酒页（据 BrewingBarrel.cs:310-320） |
| 7. 陈化 | 流年按原版机器周期给存放区的成品酒加陈化天数，夜晚收尾时统一加冰镇 | 睡前与醒来各收尾一次（据 LiunianCabinet.cs:381-430；据 ModEntry.cs:91-94） |
| 8. 模块 | 流年模块区吃模块与扩展套件，性能与节能模块改变天数与耗电 | 模块区 6×20，存放区 20×20（据 LiunianCabinet.cs:106-119；据 BrewingModuleExpansionKit.cs:8-11） |

规则要点：

- 传输线只认三类来源：原浆浓缩器、酒瓶打印机、任何可装水的液体容器（酒容器、水龙头、下水口不算）（据 MachineConnections.cs:70-90）。
- 一个来源可以连多个桶；一个桶对每一类来源只保留一条线，接新的会顶掉旧的，再选一次来源与桶就是断开（据 MachineConnections.cs:254-273）。
- 连接不分方向：先点来源再点桶，或先点桶再点来源都行（据 TransferCable.cs:84-96）。
- 打印机不会自己无限出瓶：只有桶内「打印」按钮会调用相连打印机，且要求桶的空瓶区是空的（据 BrewingBarrel.cs:216-239；据 WineBottlePrinter.cs:106-122）。
- 水源自动补水只在两边都有余量时发生，水里的水质、毒性与快感一起搬过去（据 MachineConnections.cs:565-572）。
- 浓缩器的自动模式在材料放入、输出腾空或电池电量变化时都会重试一次，电量不够只显示提示，不扣料（据 PulpConcentrator.cs:215-230；据 ConcentratorPowerChanged.cs:8-24）。
- 六台机器都带纸条栏，流年的纸条还会实时显示当前质量、陈化天数与耗电（据 MachineGuides.cs:11；据 MachineGuides.cs:173-175）。
- 收纳类物品（多功能收纳仓、xuxu 迷你储存区）每用 1 个原版储藏区扩建套件加 1 个标签页，最多 5 页（据 BrewingStorageKitSize.cs:8-14；据 RemainingItems.cs:56；据 zh.csv `be_multi_storage_description`）。

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 种子孵化器价格／占格 | 300／2×3 | 否 | 据 SeedIncubator.cs:55；据 SeedIncubator.cs:59 |
| 孵化器输入／输出区 | 12×12 / 12×12 | 否 | 据 SeedIncubator.cs:64-71 |
| 孵化器每夜耗电 | 12 kJ | 否 | 据 SeedIncubator.cs:14；据 SeedIncubator.cs:245-248 |
| 浓缩器价格／占格 | 500／2×3 | 否 | 据 PulpConcentrator.cs:138；据 PulpConcentrator.cs:142 |
| 浓缩器果实区／输出区／巨大果区 | 8×2 / 2×2 / 3×3 | 否 | 据 PulpConcentrator.cs:147-154；据 PulpConcentrator.cs:109-112 |
| 浓缩耗电 | 自动 8 kJ／份；手动 0 | 否 | 据 PulpConcentrator.cs:19；据 PulpConcentrator.cs:345 |
| 酿造桶容量／占格 | 3 L（3,000,000 mL）／2×3 | 否 | 据 BrewingBarrel.cs:105-108；据 BrewingBarrel.cs:119 |
| 酿造桶四个区 | 原料 4×2、空瓶 4×4、酵母 4×2、成品 4×4 | 否 | 据 BrewingBarrel.cs:120-139 |
| 酒瓶打印机价格／占格 | 300／2×3 | 否 | 据 WineBottlePrinter.cs:50；据 WineBottlePrinter.cs:54 |
| 酒瓶打印机输出区 | 4×4 | 否 | 据 WineBottlePrinter.cs:59 |
| 酒瓶打印耗电与产量 | 20 kJ／4 个空瓶 | 否 | 据 WineBottlePrinter.cs:14-16 |
| 水瓶打印机价格／占格 | 300／2×3 | 否 | 据 WaterBottlePrinter.cs:123-125 |
| 水瓶打印机输出区 | 6×4 | 否 | 据 WaterBottlePrinter.cs:131 |
| 水瓶打印耗电 | 6 L 每瓶 20 kJ／12 L 每瓶 40 kJ／18 L 每瓶 60 kJ | 否 | 据 WaterBottlePrinter.cs:27；据 zh.csv `be_xuxu_water_bottle_printer_guide_body` |
| 水瓶打印机升级 | 每 6 个电子元件升 1 级，最多 12 个（3 级） | 否 | 据 WaterBottlePrinter.cs:21-23；据 WaterBottlePrinter.cs:75-78 |
| 流年价格／占格 | 5200／3×3 | 否 | 据 LiunianCabinet.cs:69；据 LiunianCabinet.cs:71 |
| 流年基础耗电 | 每个有效夜晚 24 kJ，整台结算 | 由模块调整 | 据 zh.csv `be_liunian_ager_guide_body`；据 LiunianCabinet.cs:432 |
| 流年基础陈化 | 1 + 整数部分（质量 ÷125）天 | 由模块调整 | 据 zh.csv `be_liunian_ager_guide_body`；据 LiunianCabinet.cs:444-445 |
| 传输线价格／占格 | 200／3×1 | 否 | 据 TransferCable.cs:17；据 TransferCable.cs:20 |
| 一个桶每类来源 | 只保留 1 条连线 | 否 | 据 MachineConnections.cs:254-273 |
| 电池带宽 | 20 | 否 | 据 RemainingItems.cs:159 |
| 电池容量 | 200／350／500 kJ | 否 | 据 RemainingItems.cs:45-47 |
| 电池每夜回充 | 6／8／12 kJ | 否 | 据 RemainingItems.cs:45-47；据 RemainingItems.cs:162 |
| 电池售价 | 600／850／1500（售价已扣掉电芯容量） | 否 | 据 RemainingItems.cs:45-47；据 RemainingItems.cs:163 |
| 储藏区扩建 | 每个套件 1 个标签页，最多 5 页 | 否 | 据 BrewingStorageKitSize.cs:8-14 |

## 相关物品

- [[be_incubator]] —— 种子孵化器，过夜出果，每夜 12 kJ。
- [[be_fruit_pulp_concentrator]] —— 原浆浓缩器，4 果或 1 巨大果压一份原浆。
- [[be_large_brewing_barrel]] —— 酿造桶，四个仓位，自己不装电池。
- [[be_wine_printer]] —— 酒瓶打印机，20 kJ 打 4 个空酒瓶。
- [[be_xuxu_water_bottle_printer]] —— 水瓶打印机，三档水瓶分别 20／40／60 kJ。
- [[be_liunian_ager]] —— 流年酒柜，耗电陈化并冰镇，可装模块。
- [[be_xuxu_connection_pliers]] —— xuxu 传输线，先点来源再点桶即可连线。
- [[be_xuxu_basic_battery]] —— 初级电池，200 kJ，每夜回充 6 kJ。

## 相关页面

- [种植与水培](be-planting.html) —— 孵化器与水培机的产出规则。
- [酿酒与配方](be-brewing.html) —— 桶内那 4 瓶是怎么结算的。
- [净水与储水](be-water.html) —— 三种电池与八款储水容器的完整数据。
- [酿酒拓展](../mods/brewing_expansion.html) —— mod 导航页。
