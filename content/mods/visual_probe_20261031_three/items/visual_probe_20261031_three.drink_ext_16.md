---
item_id: 'visual_probe_20261031_three.drink_ext_16'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '直接喝: 热量 80, 无酒精, 走 FoodItemHelper.InitFoodItem; 「开胃」只是描述, 数据里没有食欲或消化参数'
    source: '据 AdditionalDrinkCatalog.cs:323-335、ItemCatalog.cs:2068-2071'
  - type: 'use'
    text: '冷藏与音效: 名字里的「冰镇」不是独立属性, 所有饮品都靠 Chill=true 才进得了冰箱; AudioKind=1 为玻璃瓶音效'
    source: '据 AdditionalDrinkCatalog.cs:329-334、ItemCatalog.cs:2083-2086、ChillablePatch.cs:5-11'
  - type: 'limit'
    text: '饮冰室名额: 作为无酒精软饮, 单趟最多 4 件, 与同池的茶饮、汽水一起竞争'
    source: '据 NpcStock.cs:24-29,57-59、NpcRuntime.cs:767-799'
  - type: 'sell'
    text: '商贩替换: 1% 扩展饮品分支里的候选, 无酒精所以按权重 1 抽取; 普通货架只换原版食品报价, 不直接出售它'
    source: '据 NpcOrdinaryPool.cs:8-19、VendorSpawning.cs:411-479'
sources:
  - source: '顾玉京(饮冰室)带货'
    detail: '饮品池里的软饮, 单趟无酒精上限 4 件; 买入修正 -9, 赠出桂花糕后 -18, 整摊 8% 批发(据 NpcStock.cs:24-29,46-59、NpcRuntime.cs:607,769、NpcCakeState.cs:71-77)'
    probability: '每趟 2-4 件或 5-7 件, 单件出现率待补充'
  - source: '食物商贩换货'
    detail: '只在非专门顾客的 1% 扩展饮品判定命中后才参与抽取; 替换对象限单件、未装袋的原版 FOOD/BREVAGE(据 VendorSpawning.cs:411-479、NpcOrdinaryPool.cs:10-19)'
related:
  - 'visual_probe_20261031_three.drink_ext_14'
  - 'visual_probe_20261031_three.drink_ext_15'
  - 'visual_probe_20261031_three.drink_ext_19'
notes: '价格 42, 占 1×2 格(宽 1 × 高 2), 热量 80, 非罐头非肉类, 商贩池权重 1; Chill=true, IsDrink=true, AudioKind=1(玻璃). 名称与描述来自 zh.csv:219-220. 在本批软饮里只比 β-谷物奶茶(38)贵 4 元, 比夜班柚子提神饮便宜 3 元; 与殖民地蜜桃冰茶同为 80 卡, 便宜 6 元(据 AdditionalDrinkCatalog.cs:315-336、ItemDef.cs:43-53).'
---
