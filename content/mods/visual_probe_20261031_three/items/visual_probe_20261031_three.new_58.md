---
item_id: 'visual_probe_20261031_three.new_58'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 450 摊在 2×3 六格里, 每格只有 75 卡, 是本批口粮里热量最稀的一件; 品类只有 FOOD / TREAT, 非罐头非肉类'
    source: '据 ItemCatalog.cs:1423-1434、ItemCatalog.cs:2070'
  - type: 'use'
    text: '「加热水恢复」没有机制: ItemDef 没有水温或冲泡字段, Create 只把热量 / 罐头 / 肉类交给 FoodItemHelper, 拆袋直接吃, 不需热水也不留容器'
    source: '据 ItemDef.cs:5-41、ItemCatalog.cs:2064-2071'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 30; 它不在康陶成品名单里, 摊位抽不到, 只能卖换货得来的袋子'
    source: '据 ItemCatalog.cs:1423、NpcStock.cs:11-16'
  - type: 'limit'
    text: '性价比偏低: 30 元换 450 卡, 约 15 卡/元, 在本批排中下游; 同样 450 卡的军用脱水果干块要 55 元, 但那一件只占两格'
    source: '据 ItemCatalog.cs:1423-1426、ItemCatalog.cs:1465-1468'
sources:
  - source: '食物商贩换货'
    detail: 'Weight 10 非酒, 换货权重 10; 池子只收未退役且 SpawnWeight > 0 的定义, 这件在池里(据 NpcOrdinaryPool.cs:10-19、ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(mod 与原版数量持平时)'
  - source: 'F9 调试刷出'
    detail: '测试版 F9 菜单 Spawn 下「Food / Freeze-Dried Congee Pouch」刷一件; 背包放不下时余量会被销毁(据 ItemModule.cs:38-50、ItemModule.cs:78-121)'
related:
  - 'visual_probe_20261031_three.new_55'
  - 'visual_probe_20261031_three.new_54'
  - 'visual_probe_20261031_three.new_57'
  - 'visual_probe_20261031_three.ingredient_beta_wheat_flour'
notes: '价格 30, 占 2×3 格(宽 2 × 高 3), 热量 450, 非罐头非肉类, 商贩池权重 10; Chill=false, IsDrink=false, AudioKind=0. 它和长途运输口粮包、矿工自热炖菜包、医疗流质营养餐同为六格, 却只有 450 卡, 是这批里最占柜台的低热量口粮, 适合当「看起来像一顿热饭」的占位品; 名称与描述来自 zh.csv:133-134(据 ItemCatalog.cs:1415-1435、ItemDef.cs:43-53).'
---
