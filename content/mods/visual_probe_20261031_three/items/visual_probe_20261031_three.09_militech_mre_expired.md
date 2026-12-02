---
item_id: 'visual_probe_20261031_three.09_militech_mre_expired'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 750, 是这一批里热量最高的一件; 品类 FOOD / PROCESSED_FOOD / TREAT, 非罐头非肉类, 拆包即食, 走原版进食流程'
    source: '据 ItemCatalog.cs:199-205、ItemCatalog.cs:2070'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 98, 是这一批里最贵的一件, 在整份名册的食物里也只低于部分烈酒与桂花糕; 占 2×3 格, 顾客带原版 FOOD 报价上门时按原版流程结算'
    source: '据 ItemCatalog.cs:199-202、ItemCatalog.cs:2058-2063'
  - type: 'use'
    text: '「过期」只写在名称与描述里: ItemDef 没有保质期字段, 建物品时也不读任何日期, 所以这件不会随时间腐坏或掉价; Canned=false, 音效走纸盒一档'
    source: '据 ItemDef.cs:5-41、ItemCatalog.cs:199-210、ItemCatalog.cs:2095-2098'
sources:
  - source: '食物商贩换货'
    detail: '权重 12 是名册里较高的一档, 所以军用口粮在替换池里比甜品袋(8)更容易被抽到; 替换只在顾客带原版单件 FOOD/BREVAGE 报价时发生, mod 件数一旦超过原版就停止(据 VendorSpawning.cs:401-475、BalancePolicy.cs:11-21、NpcOrdinaryPool.cs:10-22、ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(mod 与原版数量持平时)'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Expired Militech Ready-to-Eat Ration」刷一件; 调试入口与退役标记互斥, 这件未退役所以有入口(据 ItemModule.cs:38-50、ItemModule.cs:78-120)'
related:
  - 'visual_probe_20261031_three.new_54'
  - 'visual_probe_20261031_three.new_60'
  - 'visual_probe_20261031_three.10_orgiatic_omniflave'
  - 'visual_probe_20261031_three.05_allfoods_corn'
notes: '价格 98, 占 2×3 格(宽 2 × 高 3), 热量 750, 非罐头非肉类, 商贩池权重 12; Chill=false. 与 68 元的长途运输口粮包(new_54)、55 元的军用脱水果干块(new_60)同属高价口粮一档, 但只有这件顶着「过期」的名义(据 ItemCatalog.cs:191-211、ItemDef.cs:43-53).'
---
