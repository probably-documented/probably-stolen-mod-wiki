---
title: '净水、储水与电池（8 款储水容器、3 款滤芯、3 档电池）'
mod: brewing_expansion
---

*适用版本：酿酒拓展（brewing_expansion）v3.6.8.7*

这一套是酿酒线的后勤：八款储水容器决定一次能带多少水，三款滤芯和三款便携净水器负责把水洗回可用的品质，三档电池决定一晚能跑几次机器动作。水瓶打印机只出 6 L、12 L、18 L 三种水瓶，它们和其余容器一样会按剩余水量换水位贴图。

## 触发条件

- 触发时机（滤芯与净水器）：每个夜晚结算时按“今天是否已经恢复过”判断一次，没恢复过就补耐久（据 RemainingItems.cs:210-229）。
- 触发时机（电池）：每个夜晚结算时调用一次原版充电，补回固定电量（据 RemainingItems.cs:193-208；据 RemainingItems.cs:162）。
- 触发时机（储水）：把水倒进容器、从水源集水、被传输线补水都会重画水位（据 WaterContainers.cs:77-119；据 WaterContainers.cs:146-178）。
- 触发时机（水瓶打印）：在水瓶打印机里选一档按「打印」，扣电并产出对应容量的水瓶（据 WaterBottlePrinter.cs:307-330）。
- 前置条件：滤芯只能装进带滤芯槽的容器；三款水瓶明确不可装滤芯（据 WaterContainers.cs:69-72；据 zh.csv `be_xuxu_water_bottle_printer_guide_body`）。
- 概率与判定：这一套没有随机数，只有容量、耐久与电量的加减。

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 取水 | 容器接水或从水源集水，超出剩余容量的部分不收 | 集水只认 6 种水质（据 WaterContainers.cs:166-178；据 WaterContainers.cs:172） |
| 2. 过滤 | 带滤芯槽的容器装滤芯，按原版规则净化，滤芯按净化量掉耐久 | 三款滤芯的耐久上限 600／800／1000（据 RemainingItems.cs:48-50） |
| 3. 夜间回耐久 | 每个夜晚每个滤芯／净水器只恢复一次，补到上限为止 | 同一天重复结算不会叠加（据 RemainingItems.cs:216-228） |
| 4. 装瓶 | 水瓶打印机按档位产出 6 L／12 L／18 L 水瓶，电量不足不出 | 输出区 6×4（据 WaterBottlePrinter.cs:131；据 WaterBottlePrinter.cs:328） |
| 5. 供电 | 电池进机器电源槽，动作成功才扣电，失败退回 | 电池容量即电芯，售价已扣掉这部分（据 RemainingItems.cs:157-165） |
| 6. 夜间回充 | 每个夜晚电池补回 6／8／12 kJ，不超上限 | 可反复使用，不是一次性（据 RemainingItems.cs:160；据 RemainingItems.cs:162） |

规则要点：

- 八款容器里只有五款能装滤芯：60 L 水桶、清酿澄水箱、暖心杯、甜心杯、四十七爱心杯；三款水瓶不行（据 WaterContainers.cs:11-17；据 RemainingItems.cs:51-54）。
- 容器容量写在 `LIQUID_CONTAINER_CAPACITY` 上，单位是毫升；水位贴图按水量比例分档切换（0、75、90、100 与中间档）（据 WaterContainers.cs:61-64；据 WaterContainers.cs:91-98）。
- 滤芯与净水器都把“耐久上限”当价格档位（`DURABILITY_PRICING_MODE_TAG`），耐久掉下去估值跟着掉（据 RemainingItems.cs:167-176）。
- 电池售价不是标价：生成时直接把容量从价格里扣掉，所以三档电池的账面价值是 600／850／1500（据 RemainingItems.cs:163-165）。
- 电池电量决定贴图档位：满电、80%、60%、40%、20% 各一档，低于 20% 用空电档（据 RemainingItems.cs:158-190）。
- 水瓶打印机的三档要逐级解锁：1 级只有 6 L，2 级加 12 L，3 级加 18 L；未解锁的按钮点不动（据 WaterBottlePrinter.cs:75-78；据 WaterBottlePrinter.cs:189-205）。

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| xuxu 小水瓶 | 6 L，20 信用点，1×3，不可装滤芯 | 否 | WaterContainers.cs:13 |
| xuxu 细水瓶 | 12 L，40 信用点，1×4，不可装滤芯 | 否 | WaterContainers.cs:14 |
| xuxu 的超级水瓶 | 18 L，60 信用点，2×4，不可装滤芯 | 否 | WaterContainers.cs:15 |
| 清酿澄水桶 | 60 L，300 信用点，2×3，可装滤芯 | 否 | WaterContainers.cs:16 |
| 清酿澄水箱 | 30 L，200 信用点，2×3，可装滤芯 | 否 | RemainingItems.cs:51 |
| xuxu 暖心杯 | 17 L，200 信用点，2×3，可装滤芯 | 否 | RemainingItems.cs:52 |
| xuxu 甜心杯 | 30 L，400 信用点，2×3，可装滤芯 | 否 | RemainingItems.cs:53 |
| 四十七爱心杯 | 47 L，1400 信用点，2×3，可装滤芯 | 否 | RemainingItems.cs:54 |
| 青筠滤芯 | 耐久 600，每夜恢复 60，800 信用点 | 否 | RemainingItems.cs:48 |
| 凝露滤芯 | 耐久 800，每夜恢复 80，1200 信用点 | 否 | RemainingItems.cs:49 |
| 樱绯滤芯 | 耐久 1000，每夜恢复 100，2000 信用点 | 否 | RemainingItems.cs:50 |
| xuxu 初级净水器 | 耐久 500，每夜恢复 20，600 信用点 | 否 | RemainingItems.cs:110 |
| xuxu 中级净水器 | 耐久 600，每夜恢复 30，900 信用点 | 否 | RemainingItems.cs:111 |
| xuxu 高级净水器 | 耐久 1000，每夜恢复 100，2000 信用点 | 否 | RemainingItems.cs:112 |
| 净水器耗耐久 | 每净化 100 mL 水扣 1 点耐久 | 否 | 据 zh.csv `be_xuxu_water_purifier_basic_description` |
| 初期电池 | 容量 200 kJ，每夜回充 6 kJ，账面价值 600 | 否 | RemainingItems.cs:45；据 RemainingItems.cs:163 |
| 中级电池 | 容量 350 kJ，每夜回充 8 kJ，账面价值 850 | 否 | RemainingItems.cs:46；据 RemainingItems.cs:163 |
| 高级电池 | 容量 500 kJ，每夜回充 12 kJ，账面价值 1500 | 否 | RemainingItems.cs:47；据 RemainingItems.cs:163 |
| 电池带宽 | 20 | 否 | 据 RemainingItems.cs:159 |
| 水瓶打印机价格／占格 | 300／2×3 | 否 | 据 WaterBottlePrinter.cs:123-125 |
| 水瓶打印耗电 | 6 L 20 kJ／12 L 40 kJ／18 L 60 kJ | 否 | 据 WaterBottlePrinter.cs:27 |
| 水瓶打印机升级 | 每 6 个电子元件升 1 级，上限 12 个 | 否 | 据 WaterBottlePrinter.cs:21-23 |
| 可用水质 | 基础水、优质水、纯水、鬼水、锈水、沟流水 | 否 | 据 WaterContainers.cs:172 |

## 相关物品

- [[be_xuxu_small_water_bottle]] —— 6 L 水瓶，打印机一级就能出。
- [[be_xuxu_slim_water_bottle]] —— 12 L 水瓶，打印机二级解锁。
- [[be_xuxu_super_water_bottle]] —— 18 L 水瓶，打印机三级解锁。
- [[be_clear_brew_water_bucket]] —— 60 L 储水容器，可装滤芯，适合给酿造桶补水。
- [[be_clear_water_tank]] —— 清酿澄水箱，30 L，可装滤芯。
- [[be_xuxu_warm_cup]] —— 暖心杯，17 L，可装滤芯。
- [[be_xuxu_sweet_cup]] —— 甜心杯，30 L，可装滤芯。
- [[be_47_love_cup]] —— 四十七爱心杯，47 L，可装滤芯。
- [[be_qingyun_filter]] —— 青筠滤芯，耐久 600，每夜回 60。
- [[be_ninglu_filter]] —— 凝露滤芯，耐久 800，每夜回 80。
- [[be_yingfei_filter]] —— 樱绯滤芯，耐久 1000，每夜回 100。
- [[be_xuxu_water_purifier_basic]] —— 初级净水器，每 100 mL 扣 1 点耐久。
- [[be_xuxu_basic_battery]] —— 初期电池，200 kJ。
- [[be_xuxu_mid_battery]] —— 中级电池，350 kJ。
- [[be_xuxu_high_battery]] —— 高级电池，500 kJ。
- [[be_xuxu_water_bottle_printer]] —— 水瓶打印机，三档水瓶的唯一来源。

## 相关页面

- [机器与自动化](be-machines.html) —— 电池怎么进电源槽、传输线怎么补水。
- [酿酒与配方](be-brewing.html) —— 水质与毒性怎么跟着酒走。
- [种植与水培](be-planting.html) —— 水培每轮要多少水。
- [酿酒拓展](../mods/brewing_expansion.html) —— mod 导航页。
