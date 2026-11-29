---
item_id: 'visual_probe_20261031_three.18_kangtao_matcha'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 450, 豆乳布丁配微苦抹茶风味, 占 2×2 的独立杯装; 品类只有 FOOD / TREAT, 非罐头非肉类, 开盖即食'
    source: '据 ItemCatalog.cs:684-690、ItemCatalog.cs:2070'
  - type: 'use'
    text: 'Chill=true: 补丁只在原版 IsChillable 返回 false 时接手, 把这个定义里的 Chill 当结果, 所以这杯布丁能放进机器冰箱'
    source: '据 ItemCatalog.cs:691、ChillablePatch.cs:5-11'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 70, 是本批十件里最高的一件; 只占 2×2 格, 每格单价明显高于 2×3 的「有」机食品甜品糊'
    source: '据 ItemCatalog.cs:684、ItemCatalog.cs:2058-2063、ItemCatalog.cs:2082'
sources:
  - source: '康陶食品带货'
    detail: '康陶食品每趟从 25 种成品里按权重不重复抽 4-6 件(默认货量), 再配 1-2 件原料; 抹茶布丁在名单里且权重 1. 到访频率默认 7 天, 可调成 10 天或 4 天; 货量较少时 3-4 件, 较多时 6 件(据 NpcStock.cs:11-16,82-105、NpcRuntime.cs:364-388、NpcOptions.cs:24-25,28-30,60-61)'
    probability: '默认档下在康陶每趟 4-6 件里占 1 席'
  - source: '食物商贩换货'
    detail: '顾客带单件原版 FOOD/BREVAGE 来报价时, 补丁先按 mod 与原版件数配平决定是否替换, 再按 Weight 加权抽; 这件 Weight 8, 与另外三件冷藏甜品同档(据 VendorSpawning.cs:76-99,401-475、BalancePolicy.cs:11-21、NpcOrdinaryPool.cs:10-22、ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(件数持平时)'
related:
  - 'visual_probe_20261031_three.17_kangtao_lychee'
  - 'visual_probe_20261031_three.15_kangtao_synth_sausage'
  - 'visual_probe_20261031_three.04_kangtao_curry'
  - 'visual_probe_20261031_three.npc_card_cheng'
notes: '价格 70, 占 2×2 格(宽 2 × 高 2), 热量 450, 非罐头非肉类(Canned=false, Meat=false), 商贩池权重 8; Chill=true, IsDrink=false. 康陶两款杯装甜品里它贵 5 元, 描述强调抹茶的微苦与清雅绿色; 价格在整个上柜食物里也是贵档, 只低于军用口粮一类(据 ItemCatalog.cs:676-696、ItemCatalog.cs:191-211、ItemDef.cs:43-53).'
---
