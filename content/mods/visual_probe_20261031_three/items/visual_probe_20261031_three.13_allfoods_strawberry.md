---
item_id: 'visual_probe_20261031_three.13_allfoods_strawberry'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 450, 草莓风味甜酱配合成奶油的独立杯装甜品, 占 2×2; 品类只有 FOOD / TREAT, 非罐头非肉类, 开盖即食'
    source: '据 ItemCatalog.cs:579-585、ItemCatalog.cs:2070'
  - type: 'use'
    text: 'Chill=true: 机器冰箱原版判定为 false 时由补丁接手返回 true, 这杯奶油能放进冰箱冷藏; 同批的全食品蜜桃布丁与「有」机食品两袋甜品糊也带同一标记'
    source: '据 ItemCatalog.cs:586、ChillablePatch.cs:5-11'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 25, 占 2×2 格; Canned=false 且 AudioKind=0, 拿起放下走纸盒音效, 出售按原版 FOOD 流程结算'
    source: '据 ItemCatalog.cs:579、ItemCatalog.cs:2058-2063、ItemCatalog.cs:2082、ItemCatalog.cs:2089-2098'
sources:
  - source: '康陶食品带货'
    detail: '固定商贩康陶食品每趟摆 4-6 件成品(默认货量), 先抽 1-2 件原料, 其余按权重从 25 种成品里不重复抽; 这件在名单里且权重 1, 整张名单只有 new_51 被压到 0.25. 两位商贩首次到访不早于第 2 天, 之后默认每 7 天一次(据 NpcStock.cs:11-16,82-105、NpcRuntime.cs:364-388、NpcState.cs:90-101、NpcOptions.cs:28-30,56-61)'
    probability: '默认档下在康陶每趟 4-6 件里占 1 席'
  - source: '食物商贩换货'
    detail: '拾荒者食物摊、小偷食物摊、拾荒者杂货摊的进货入口都挂了补丁: 顾客带未装袋、数量为 1 的原版 FOOD/BREVAGE 报价时, 按 mod 与原版件数配平决定是否换成 mod 物品, 再按 Weight 加权抽; 这件 Weight 8(据 VendorSpawning.cs:76-99,401-475、BalancePolicy.cs:11-21、NpcOrdinaryPool.cs:10-22)'
    probability: '每件原版食物报价约 50%(件数持平时)'
related:
  - 'visual_probe_20261031_three.14_allfoods_peach'
  - 'visual_probe_20261031_three.05_allfoods_corn'
  - 'visual_probe_20261031_three.01_allfoods_meatworld'
  - 'visual_probe_20261031_three.15_organic_strawberry'
notes: '价格 25, 占 2×2 格(宽 2 × 高 2), 热量 450, 非罐头非肉类(Canned=false, Meat=false), 商贩池权重 8; Chill=true, IsDrink=false. 全食品的甜品线里它与 14_allfoods_peach 同价 25、同热量 450、同占 2×2, 差别只在口味与描述; 比「有」机食品那两袋甜品糊(55 / 68)便宜一档, 但热量相同(据 ItemCatalog.cs:571-591、ItemCatalog.cs:592-612、ItemDef.cs:43-53).'
---
