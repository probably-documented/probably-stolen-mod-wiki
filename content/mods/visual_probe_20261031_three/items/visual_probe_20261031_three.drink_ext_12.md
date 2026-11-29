---
item_id: 'visual_probe_20261031_three.drink_ext_12'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '当低度开胃酒喝: 酒精等级 2, 热量 0, 走 InitAlcohol; 「开胃」没有对应机制, 喝下去只按 2 度酒精结算'
    source: '据 AdditionalDrinkCatalog.cs:257-262、ItemCatalog.cs:2064-2066'
  - type: 'use'
    text: '冷藏与音效: Chill=true 可冷藏; AudioKind=1 走玻璃瓶音效. 1×2 的瓶型与蜂蜜威士忌同档, 适合摆在柜台前排'
    source: '据 AdditionalDrinkCatalog.cs:260-267、ItemCatalog.cs:2083-2086、ChillablePatch.cs:5-11'
  - type: 'limit'
    text: '酒类占位: 它在 YinAlcoholSet 里, 与另外 11 款扩展酒共享每趟 3 件的酒上限, 只有 2 度也不会因此多占名额'
    source: '据 NpcStock.cs:24-29,57-59'
  - type: 'sell'
    text: '商贩替换: 与其余扩展饮一样要过 1% 判定; 因酒精等级大于 0, 抽取权重按 1.18 计, 比软饮稍易出现'
    source: '据 NpcOrdinaryPool.cs:8-19、VendorSpawning.cs:453-479、ItemDef.cs:43-53'
sources:
  - source: '顾玉京(饮冰室)带货'
    detail: '饮冰室候选池里的酒类之一, 单趟酒上限 3 件; 买入修正 -9, 赠出桂花糕后 -18, 整摊 8% 批发(据 NpcStock.cs:24-29,46-59、NpcRuntime.cs:607,769、NpcCakeState.cs:71-77)'
    probability: '每趟 2-4 件或 5-7 件, 单件出现率待补充'
  - source: '食物商贩换货'
    detail: '顾客带单件、未装袋的原版 FOOD/BREVAGE 来报价, 且 1% 判定落到扩展饮品池时, 才按 SpawnWeight 参与抽取(据 VendorSpawning.cs:411-479、NpcOrdinaryPool.cs:10-19)'
related:
  - 'visual_probe_20261031_three.drink_ext_04'
  - 'visual_probe_20261031_three.drink_ext_10'
  - 'visual_probe_20261031_three.drink_ext_11'
  - 'visual_probe_20261031_three.npc_card_yin'
notes: '价格 128, 占 1×2 格(宽 1 × 高 2), 热量 0, 酒精等级 2, 非罐头非肉类, 商贩池字面量权重 1(酒精 1.18); Chill=true, IsDrink=true, AudioKind=1(玻璃). 名称与描述来自 zh.csv:213-214. 128 元是本批最低价, 与赤炉红星二锅头同价; 扩展酒里只比殖民地黑啤的 95 元贵. 2 度与金陵桂花酿、柚子清酒、陈年黄酒、黑樱桃利口酒同档, 比黑啤的 1 度高一级(据 AdditionalDrinkCatalog.cs:249-270、ItemDef.cs:43-53).'
---
