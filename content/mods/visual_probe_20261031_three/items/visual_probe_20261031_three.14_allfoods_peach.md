---
item_id: 'visual_probe_20261031_three.14_allfoods_peach'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 450, 蜜桃风味奶油布丁, 占 2×2 的独立杯装; 品类只有 FOOD / TREAT, 非罐头非肉类, 开盖即食, 不需要再加工'
    source: '据 ItemCatalog.cs:600-606、ItemCatalog.cs:2070'
  - type: 'use'
    text: 'Chill=true: 冰箱原版 IsChillable 返回 false 时补丁把定义里的 Chill 当结果, 所以这杯布丁能进机器冰箱冷藏; 补丁只在 false 时接手, 不会改变别的物品'
    source: '据 ItemCatalog.cs:607、ChillablePatch.cs:5-11'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 25; 软包装按纸盒音效 InitCartonBox, 摆上柜台后按原版 FOOD 结算'
    source: '据 ItemCatalog.cs:600、ItemCatalog.cs:2058-2063、ItemCatalog.cs:2082、ItemCatalog.cs:2095-2098'
sources:
  - source: '康陶食品带货'
    detail: '康陶食品的成品货单里带着这件, 每趟从 25 种成品里按权重不重复抽 4-6 件(默认货量), 另配 1-2 件原料; 它在名单里权重 1. 首次到访不早于第 2 天, 之后默认每 7 天一次, 货量可调成较少(3-4 件)或较多(6 件)(据 NpcStock.cs:11-16,82-105、NpcRuntime.cs:364-388、NpcState.cs:90-101、NpcOptions.cs:28-30,56-61)'
    probability: '默认档下在康陶每趟 4-6 件里占 1 席'
  - source: '食物商贩换货'
    detail: '拾荒者、食物小偷、杂货摊的进货入口挂了补丁, 顾客带单件原版 FOOD/BREVAGE 报价时可能被换成 mod 物品; 换不换先按件数配平, 换哪件再按 Weight 抽, 这件 Weight 8(据 VendorSpawning.cs:76-99,401-475、BalancePolicy.cs:11-21、NpcOrdinaryPool.cs:10-22、ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(件数持平时)'
related:
  - 'visual_probe_20261031_three.13_allfoods_strawberry'
  - 'visual_probe_20261031_three.06_holobites_peach'
  - 'visual_probe_20261031_three.05_allfoods_corn'
  - 'visual_probe_20261031_three.16_organic_caramel'
notes: '价格 25, 占 2×2 格(宽 2 × 高 2), 热量 450, 非罐头非肉类, 商贩池权重 8; Chill=true. 它与 13_allfoods_strawberry 是同一模板的两种口味, 价格、热量、占格完全一致; 同为蜜桃主题的 06_holobites_peach 只要 21 元但热量仅 250、占 2×3, 分属两条产品线(据 ItemCatalog.cs:592-612、ItemCatalog.cs:445-465、ItemDef.cs:43-53).'
---
