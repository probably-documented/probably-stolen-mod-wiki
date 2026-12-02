---
item_id: 'visual_probe_20261031_three.08_holobites_mint'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 250, 薄荷风味即食甜品, 非罐头非肉类; 品类 FOOD / TREAT, 拆袋即食, 走 FoodItemHelper 的原版进食初始化'
    source: '据 ItemCatalog.cs:495-501、ItemCatalog.cs:2070'
  - type: 'use'
    text: 'Chill=true, 是这一批里少数能进冰箱的食物之一; 补丁只在冰箱原版返回 false 时接手, 所以它不会改变别的物品的冷藏判定'
    source: '据 ItemCatalog.cs:502、ChillablePatch.cs:5-11'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 21, 与同组两件甜品糊同价, 占 2×3 格; 顾客带原版 FOOD 报价上门时按原版流程结算这件'
    source: '据 ItemCatalog.cs:495-499、ItemCatalog.cs:2058-2063'
sources:
  - source: '食物商贩换货'
    detail: '商贩报价替换的池子里含全部未退役、权重大于 0 的定义, 薄荷甜品的权重是 8: 拾荒者与食品过剩这类顾客上门时, 原版单件 FOOD/BREVAGE 会被整件换掉再按权重抽, 同一批里农民与泥炭客只掷一次 10% 的命中(据 VendorSpawning.cs:401-475、NpcOrdinaryPool.cs:10-22、FarmerVisitPolicy.cs:13-29、ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(mod 与原版数量持平时); 农民一类顾客每次来访 10%'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Holobites Mint Pie Dessert」刷一件; 名称与描述先查 zh.csv 再回退英文(据 ItemModule.cs:38-50、ItemCatalog.cs:2055-2056、ItemCatalog.cs:2214-2225、Localization/zh.csv:45-46)'
related:
  - 'visual_probe_20261031_three.06_holobites_peach'
  - 'visual_probe_20261031_three.07_holobites_grape'
  - 'visual_probe_20261031_three.spunky_monkey_mint'
  - 'visual_probe_20261031_three.drink_ext_27'
notes: '价格 21, 占 2×3 格, 热量 250, 非罐头非肉类, 商贩池权重 8; Chill=true. 三件全息小吃里只有它是「甜品」而不是「甜品糊」, 但数值与另两件完全相同(据 ItemCatalog.cs:487-507、ItemDef.cs:43-53).'
---
