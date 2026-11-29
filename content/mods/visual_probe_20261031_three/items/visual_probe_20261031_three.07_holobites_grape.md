---
item_id: 'visual_probe_20261031_three.07_holobites_grape'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 250, 葡萄风味甜品糊, 非罐头非肉类; 只带 FOOD / TREAT 两类, 类型里没有 BREVAGE, 与同组两件一样只当甜品'
    source: '据 ItemCatalog.cs:474-480、ItemCatalog.cs:2070'
  - type: 'use'
    text: 'Chill=true: 冰箱原版判定为不可冷藏时, 补丁把定义里的 Chill 当作结果, 这袋甜品糊因此能放进机器冰箱; 放进冰箱不影响它的价格与格位'
    source: '据 ItemCatalog.cs:481、ChillablePatch.cs:5-11'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 21, 2×3 竖袋; 商贩报价结算走原版 FOOD 流程, AudioKind=0 时音效走纸盒一档'
    source: '据 ItemCatalog.cs:474-477、ItemCatalog.cs:2058-2063、ItemCatalog.cs:2095-2098'
sources:
  - source: '食物商贩换货'
    detail: '商贩上门时, 原版单件 FOOD/BREVAGE 报价可能被换成本包物品; 是否换由 BalancePolicy 的件数配平决定, 换哪件按 SpawnWeight 抽, 这件权重 8. 同一次上门里 mod 件数一旦超过原版就停止替换, 所以甜品糊不会整桌刷满(据 VendorSpawning.cs:401-475、BalancePolicy.cs:11-21、NpcOrdinaryPool.cs:10-22、ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(mod 与原版数量持平时)'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Holobites Grape Pie Dessert Paste」刷一件; 只有未退役的物品注册这个调试入口(据 ItemModule.cs:38-50、ItemModule.cs:78-120)'
related:
  - 'visual_probe_20261031_three.06_holobites_peach'
  - 'visual_probe_20261031_three.08_holobites_mint'
  - 'visual_probe_20261031_three.13_allfoods_strawberry'
  - 'visual_probe_20261031_three.true_juice_grape_pouch'
notes: '价格 21, 占 2×3 格, 热量 250, 非罐头非肉类, 商贩池权重 8; Chill=true. 三件全息小吃同为 21 元 250 卡, 差别只在口味文本与贴图; 葡萄味与「真」果汁葡萄味是两条不同产品线, 后者是 BREVAGE(据 ItemCatalog.cs:466-486、ItemDef.cs:43-53).'
---
