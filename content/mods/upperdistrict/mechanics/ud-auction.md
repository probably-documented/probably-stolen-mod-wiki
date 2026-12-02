---
title: '拍卖与工具（午夜拍卖行、果园、委托、搬家、彩票与新闻）'
mod: upperdistrict
---
*适用版本：上层区拾荒其实是偷窃（upperdistrict）v2.01.84*

地图上除了四处偷窃点，还有四个不靠偷的入口：果园用体力换种子、黑市委托先付钱次日送货、搬家公司按四成收全部物品并卖工具与物资箱、彩票店卖双色球和刮刮乐。金库的货来自午夜拍卖行，酒窖的酒来自酿酒拓展，烟店卖香烟拓展的 17 种原生香烟；七条随机新闻同时改写这些入口的价格与警戒。

## 触发条件

- 触发时机：果园、搬家公司、彩票店都只在打烊后、今晚还有外出次数时开放；进店本身不收费，回店扣一次外出机会（据 ModEntry.cs:3396-3402；据 zh.csv 的 `map_available_only`）。
- 果园：0 级即可，免费，每天只能打工一次（据 ExpeditionRules.cs:19-22；据 OrchardRules.cs:28-40）。
- 黑市委托：在店内终端左下角的委托板下单，不必亲自出门，也不消耗外出次数，但下单时仍要求夜间与剩余外出次数；每晚合计最多 3 单，同一地点当晚只能下一单，金库不接受新委托（据 CommissionRules.cs:8-54）。
- 搬家公司与彩票店：免费进入；搬家公司首批至少 16 只物资箱，并补齐玩家还没有的工具（据 MerchantAvailabilityRules.cs:7-13、ModEntry.cs:3493-3497）。
- 联动门槛：酒窖与果园要酿酒拓展，烟店要香烟拓展，金库要午夜拍卖行；缺一个只锁对应入口，不扣费（据 ModEntry.cs:5660-5707；据 zh.csv 的 `error_brewing_source`、`error_tobacco_missing`、`error_vault_missing`）。
- 概率与判定：委托货物在付款前固定并写进存档，次日的送货人排在正常来客之后到柜台（据 ModEntry.cs:1182-1260；据 zh.csv 的 `commission_prepaid`）。

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 果园打工 | 每次扣 200 体力换 1 枚种子（外环区每 50 声望 +1，丰收事件再 +1），回店结算一次 200 元与 2 点外环区声望 | 1000 体力最多 5 次，种子无热度（据 OrchardRules.cs:7-26、ModEntry.cs:4284-4340） |
| 2. 黑市委托 | 选一档或二档，付钱后货物当场固定；次日送货人到柜台逐件卸货 | 柜台满时保留待交，不重复收费（据 ModEntry.cs:1182-1260、ModEntry.cs:955-1015） |
| 3. 搬家公司 | 卖东西按（当前价值 + 基础价值）的四成结算；买物资箱或五种工具 | 每买走 1 件补 1 只随机箱（据 EconomyRules.cs:13-23、ModEntry.cs:3155-3170） |
| 4. 彩票店 | 双色球选 4 红 1 蓝，每注 5 元；或买 10/20/40 元的刮刮乐 | 购买即开奖，摇奖动画可跳过（据 LotteryPolicy.cs:9-31、ModEntry.cs:2915） |
| 5. 工具 | 手套与撬棍改警戒，掌机开箱，封装机封箱，卡车装货 | 手套、撬棍必须随身；掌机与封装机从工具箱里选取也能用（据 ModEntry.cs:5789-5805） |
| 6. 新闻事件 | 七条事件进原版普通事件池，每条持续 2 天、冷却 7 天 | 读档不重抽，剩余天数随原版事件保存（据 DistrictEventDefinition.cs:11-15） |

规则要点：

- 委托费用：非果园地点 = 入场费 × 档位系数（一档 1、二档 3）÷ 5 后向上取整，也就是一档两成、二档六成；果园例外，一档 100 元 4 枚、二档 500 元 8 枚，二档首枚保证基础价值不低于 500 的果实（据 DistrictRules.cs:47-79；据 CommissionRules.cs:104-110）。
- 委托件数：普通地点一档 2 件、二档 5 件；果园一档 4 枚、二档 8 枚（据 DistrictRules.cs:65-79）。
- 下单会推进该地点的到访次数与冷却（酒窖加 2 天、烟店加 4 天），酒窖的下一次门票因此 +100；果园委托不影响当天打工（据 CommissionRules.cs:112-137；据 DistrictRules.cs:11-14）。
- 委托不扣声望、不增调查、不发入场经验，也不吃撬棍的额外产出；货物从该地点自己的固定池里抽，酒窖给酒、烟店给香烟、果园给果实、上层区与治安部给对应池的物品（据 zh.csv 的 `commission_prepaid`；据 ModEntry.cs:1276-1295、ModEntry.cs:1182-1230）。
- 搬家公司收全部物品，价格是（当前价值 + 基础价值）× 40% 向下取整；货单只在首次进店或补货时生成，跨天、读档、重进都不整批重刷（据 EconomyRules.cs:13-23；据 MerchantStock.cs:5-15）。
- 每付款买走 1 件商品补 1 只随机物资箱（证据、医疗、安保、勤务、工程五类之一）；物资箱至少 16 只、库存总量最多 64；玩家已经拥有的工具不再上架，卖掉或丢失后会补回（据 MerchantAvailabilityRules.cs:9-40、ModEntry.cs:3142-3153、ModEntry.cs:3493-3500）。
- 双色球一注 5 元，单次最多 130944 注（全部 654720 种组合的两成）；满注时三成订单净赚、其中百分之三净赚两倍票款、头奖占盈利订单的 0.001%；注数不满按比例降低，200 注及以下只把三至六等奖的中奖机会提高一半（据 LotteryPolicy.cs:9-31、LotteryPolicy.cs:69-86；据 zh.csv 的 `lottery_rules`）。
- 奖金：一等奖税前 120 万、二等奖 30 万，各扣三成税，税后 84 万与 21 万；三至六等奖 3000、200、10、5 元（据 LotteryPolicy.cs:55-67、NumberDraw.cs:17-24）。
- 刮刮乐售价是面值的两倍（10、20、40 元），最高奖 10、15、40 万；中奖票数是参考票种的两倍，售出的票不放回票组（据 ScratchTickets.cs:18-56；据 zh.csv 的 `lottery_rules`）。
- 五种工具：手套（3000 元，4×3）警戒上限 +15、每次增长 -1；撬棍（5000 元，4×1）每次多 1 件、增长 +1；黑客掌机（12000 元，2×2）装电池后每开一箱耗 20 电量；封装机（500 元，2×2）把已开的物资箱按当前内容重新上锁，不刷新内容；搬家卡车（8000 元，4×4）自带 20×8 货舱，还能当外出背包（据 ModEntry.cs:5557-5575、EconomyRules.cs:5-11；据 zh.csv 的 `item_hacker_description`、`item_sealer_description`、`item_truck_description`）。
- 手套与撬棍在博士的原版商店也有卖，搬家公司五种都卖；已经拥有时不重复上架（据 ModEntry.cs:5612-5620；据 zh.csv 的 `native_shop_hint`）。
- 金库货源：每件九成是拍卖行专属散件（标价至少 1100，越贵越稀有），一成是医疗、奢侈品、违禁品、工程集装箱各 2.5%；箱内只抽本类 1 至 2 级、标价至少 1100 的货，数量与种子固定后可存档（据 LootProbabilityCatalog.cs:19-23；据 VaultLootSource.cs:179-237、VaultLootSource.cs:280-300）。
- 酒窖只出酿酒拓展的 57 款成品酒，基础警戒上限固定 40、冷却 2 天；果园的种子只取 16 种作物里基础价值与当前价值都不超过 500 的 14 种（据 LootProbabilityCatalog.cs:15-16、ModEntry.cs:5756；据 zh.csv 的 `wine_notice`、`orchard_work_notice`）。
- 烟店按价值递减概率生成 17 种原生香烟（100、180、260、450、900 五档），真伪与烟况在生成时就定，全部带 100% 热度；入场一次扣 15 点黑市声望，离场不再补扣（据 TobaccoLootRules.cs:9-63、TobaccoLootSource.cs:165-185；据 zh.csv 的 `tobacco_reputation_preview`）。
- 七条新闻：治安部人手告急（声望额度 -20%）、上层区慈善晚宴（上层区警戒增长 -1）、金库安防检修（上限 +15）、酒窖集中盘点（增长 +2）、果园育种丰收（每次多 1 枚种子）、搬家公司仓库清退（物资箱 -20%）、黑市运输受阻（新委托 +20%）（据 DistrictEventRules.cs:19-108；据 zh.csv 的 `event_*_effect`）。

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 果园体力 | 1000，每次打工扣 200 | 否 | 据 OrchardRules.cs:7-11、OrchardRules.cs:23-26 |
| 果园每次种子 | 1 + 外环区声望 ÷ 50 | 丰收事件 +1 | 据 OrchardRules.cs:15-21、DistrictEventRules.cs:88-96 |
| 果园工钱 | 200 元与 2 点外环区声望 | 否 | 据 OrchardRules.cs:11-13、OrchardRules.cs:52-67 |
| 委托上限 | 每晚 3 单，同地点每晚 1 单 | 否 | 据 CommissionRules.cs:8、CommissionRules.cs:44-54 |
| 委托费用 | 非果园一档入场费的两成、二档六成；果园 100 / 500 元 | 黑市运输受阻 +20% | 据 DistrictRules.cs:47-63、DistrictEventRules.cs:98-108 |
| 委托件数 | 一档 2 件、二档 5 件；果园 4 / 8 枚 | 否 | 据 DistrictRules.cs:65-79 |
| 搬家公司收购价 | （当前价值 + 基础价值）× 40%，向下取整 | 原版事件与香水可改报价 | 据 EconomyRules.cs:13-23 |
| 搬家公司物资箱 | 至少 16 只，库存上限 64 | 否 | 据 MerchantAvailabilityRules.cs:9-11、MerchantAvailabilityRules.cs:42-49 |
| 彩票票价 | 5 元一注 | 否 | 据 LotteryPolicy.cs:11 |
| 彩票注数上限 | 130944 注（全部组合的两成） | 现金不足时按现金设注数 | 据 LotteryPolicy.cs:9、ModEntry.cs:2795 |
| 满注盈利概率 | 30%，其中 3% 净赚两倍票款 | 按注数等比降低 | 据 LotteryPolicy.cs:15-31 |
| 一等奖 | 税前 120 万，税后 84 万 | 否 | 据 LotteryPolicy.cs:55-67、NumberDraw.cs:17-24 |
| 二等奖 | 税前 30 万，税后 21 万 | 否 | 据 LotteryPolicy.cs:55-67、NumberDraw.cs:17-24 |
| 三至六等奖 | 3000、200、10、5 元 | 200 注及以下中奖机会 +50% | 据 LotteryPolicy.cs:55-67；据 zh.csv 的 `lottery_rules` |
| 刮刮乐 | 售价 10、20、40 元，最高奖 10、15、40 万 | 否 | 据 ScratchTickets.cs:18-56 |
| 工具价格 | 手套 3000、撬棍 5000、掌机 12000、封装机 500、卡车 8000 | 清退事件只改物资箱 | 据 ModEntry.cs:5557-5575、EconomyRules.cs:5-11 |
| 掌机耗电 | 每开一箱 20 电量 | 否 | 据 EconomyRules.cs:9-11；据 zh.csv 的 `item_hacker_description` |
| 金库散件与集装箱 | 90% 散件、10% 集装箱（四类各 2.5%） | 否 | 据 LootProbabilityCatalog.cs:19-23 |
| 新闻事件 | 持续 2 天、冷却 7 天、权重 8 | 否 | 据 DistrictEventDefinition.cs:11-15 |
| 烟店香烟 | 17 种，全部带 100% 热度 | 否 | 据 TobaccoLootRules.cs:35-63、ModEntry.cs:5899-5903 |

## 相关物品

- [[upperdistrict.gloves]] —— 带进背包时警戒上限 +15、每次警戒增长 -1，搬家公司与博士商店都卖。
- [[upperdistrict.crowbar]] —— 每次多偷 1 件，警戒增长 +1。
- [[upperdistrict.hacker]] —— 装电池后对自有上锁物资箱使用，每箱耗 20 电量。
- [[upperdistrict.sealer]] —— 把已打开的物资箱按当前内容重新封装，不刷新物品。
- [[upperdistrict.truck]] —— 4×4 的搬货工具，20×8 货舱也能当外出背包。

## 相关页面

- [四厂与盗窃](ud-districts.html) —— 工业区解锁、四厂警戒与分段扣声望。
- [上层区拾荒其实是偷窃](../mods/upperdistrict.html) —— mod 导航页。
- [酿酒拓展](../mods/brewing_expansion.html) —— 酒窖的 57 款成品酒与果园的种子。
- [香烟拓展](../mods/tobacco_expansion.html) —— 烟店的 17 种原生香烟与真伪、烟况。
- [小窝竞拍之王](../mods/xiaowo_night_auction.html) —— 金库散件与集装箱的货源。
