---
item_id: 'visual_probe_20261031_three.drink_ext_10'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '当烈酒喝: 酒精等级 4(名册最高档), 热量字段填 0, 建物品时走 ConsumableHelper.InitAlcohol 而不是食物初始化; 2×3 的瓶身是本批占地最大的一档'
    source: '据 AdditionalDrinkCatalog.cs:213-218、ItemCatalog.cs:2064-2066'
  - type: 'use'
    text: '冷藏与音效: Chill=true 所以能进冰箱; AudioKind=1 走 InitGlass, 拿起放下是玻璃瓶声, 与同组的波本、威士忌一致'
    source: '据 AdditionalDrinkCatalog.cs:219-222、ItemCatalog.cs:2083-2086、ChillablePatch.cs:5-11'
  - type: 'limit'
    text: '顾玉京的酒池: drink_ext_01 到 12 都登记成酒, 她一趟最多摆 3 件酒, 抽满后剩下的名额才给软饮, 所以这件要和其余 11 款扩展酒抢位'
    source: '据 NpcStock.cs:24-29,46-59、NpcRuntime.cs:767-799'
  - type: 'sell'
    text: '商贩货架: 只挂在顾客带原版 FOOD/BREVAGE 报价的替换上, 且要先过 1% 的扩展饮品判定; 权重 1 再按酒精乘 1.18'
    source: '据 NpcOrdinaryPool.cs:8-19、VendorSpawning.cs:453-479、ItemDef.cs:43-53'
sources:
  - source: '顾玉京(饮冰室)带货'
    detail: '到访摆货时从 8 种酒、10 种常用饮与 27 种扩展饮合并的候选池抽, 它在酒类一侧; 买入修正 -9, 送出江南桂花糕后变 -18, 整摊另有 8% 批发折扣(据 NpcStock.cs:24-29,46-59、NpcRuntime.cs:607,769,783、NpcCakeState.cs:71-77)'
    probability: '每趟摆 2-4 件或 5-7 件, 单件出现率待补充'
  - source: '食物商贩换货'
    detail: '只换单件、未装袋的原版食品报价; 扩展饮品还要先过 NpcOrdinaryPool 的 1% 判定, 农民一类专门顾客不参与这一层(据 VendorSpawning.cs:411-479、NpcOrdinaryPool.cs:10-19)'
related:
  - 'visual_probe_20261031_three.drink_ext_09'
  - 'visual_probe_20261031_three.drink_ext_11'
  - 'visual_probe_20261031_three.drink_ext_12'
  - 'visual_probe_20261031_three.npc_card_yin'
notes: '价格 168, 占 2×3 格(宽 2 × 高 3), 热量 0, 酒精等级 4, 非罐头非肉类, 商贩池字面量权重 1(酒精项按 1.18 计); Chill=true, IsDrink=true, AudioKind=1(玻璃). 名称与描述来自 zh.csv:209-210. 与赤炉陈年黄酒同为 168 元, 比联邦枫糖波本便宜 10 元; 扩展酒里比它贵的只有礼盒版波本 500、月港干邑 380、金陵桂花酿 258 与联邦枫糖波本 178(据 AdditionalDrinkCatalog.cs:205-226、ItemDef.cs:43-53).'
---
