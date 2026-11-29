---
item_id: 'visual_probe_20261031_three.16_organic_caramel'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 450, 香草甜香配焦糖的细滑甜品糊, 软包占 2×3; 品类只有 FOOD / TREAT, 非罐头非肉类, 挤着吃'
    source: '据 ItemCatalog.cs:642-648、ItemCatalog.cs:2070'
  - type: 'use'
    text: 'Chill=true: 补丁只在冰箱原版返回 false 时接手, 把定义里的 Chill 当作结果, 这袋甜品糊因此能进冰箱; 它不会放宽别的物品的冷藏判定'
    source: '据 ItemCatalog.cs:649、ChillablePatch.cs:5-11'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 68, 是本批四件甜品里最贵的一件; 占 2×3 格, 软包装音效走 InitCartonBox'
    source: '据 ItemCatalog.cs:642、ItemCatalog.cs:2058-2063、ItemCatalog.cs:2082、ItemCatalog.cs:2095-2098'
sources:
  - source: '康陶食品带货'
    detail: '康陶食品每趟从 25 种成品里按权重不重复抽 4-6 件(默认货量), 另配 1-2 件原料; 这件在名单里且权重 1. 货量在 mod 选项里可调: 较少时 3-4 件, 较多时 6 件; 实际摆出还受柜台空间限制(据 NpcStock.cs:11-16,82-105、NpcRuntime.cs:364-388,767-800、NpcOptions.cs:25,30,61)'
    probability: '默认档下在康陶每趟 4-6 件里占 1 席'
  - source: '食物商贩换货'
    detail: '拾荒者食物摊、小偷食物摊、杂货摊的报价入口挂了补丁, 单件原版 FOOD/BREVAGE 可能被换成 mod 物品; 先按件数配平, 再按 Weight 加权, 这件 Weight 8(据 VendorSpawning.cs:76-99,401-475、BalancePolicy.cs:11-21、NpcOrdinaryPool.cs:10-22、ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(件数持平时)'
related:
  - 'visual_probe_20261031_three.15_organic_strawberry'
  - 'visual_probe_20261031_three.11_orgiatic_salsa_agave'
  - 'visual_probe_20261031_three.18_kangtao_matcha'
  - 'visual_probe_20261031_three.14_allfoods_peach'
notes: '价格 68, 占 2×3 格(宽 2 × 高 3), 热量 450, 非罐头非肉类, 商贩池权重 8; Chill=true. 「有」机食品两袋甜品糊里它贵 13 元, 描述强调随身软包装; 同批最贵的 18_kangtao_matcha 卖 70, 但占 2×2, 比它省一格(据 ItemCatalog.cs:634-654、ItemCatalog.cs:676-696、ItemDef.cs:43-53).'
---
