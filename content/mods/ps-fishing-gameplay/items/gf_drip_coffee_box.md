---
item_id: 'gf_drip_coffee_box'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'showcase'
    text: '远洋打捞的收藏品：挂在冷藏箱、幽灵船、隐藏出口三种节点上，并在 260 条打捞规格表里登记为 Collectible；打捞结算时固定归入价值档 3（金档货）'
    source: '据 TackleShop/TidalExpeditionRuntime.cs:4541-4546,4605,23371-23381'
  - type: 'story'
    text: '斗鱼赛「熬夜冠军杯」冠军奖品：600 信用点 + 盒装挂耳咖啡 ×1；亚军、四强没有这件物品'
    source: '据 Fishing.Tournament.daily-events.json:838-859'
  - type: 'limit'
    text: '不能当食物吃、也不走市场挂单：ConsumableKind 为 None、热量 0、ExchangeEnabled=false；只挂 FOOD 与 LUXURY_ITEM 两个品类'
    source: '据 Fishing.Items.loot.json:122-137; Fishing.Gameplay.metadata.json:4896-4951'
sources:
  - source: '远洋打捞（冷藏箱／幽灵船／隐藏出口）'
    detail: '作为 CollectibleSource 挂在三种节点上，同时在打捞规格表里登记为 Collectible，最高价值上限 1000（据 TackleShop/TidalExpeditionRuntime.cs:889,4541-4546,4605）'
    probability: '待补充：节点内按打捞档位权重抽，源码没有给这单件的固定百分比'
  - source: '斗鱼赛（主题「熬夜冠军杯」）'
    detail: '冠军 600 信用点 + 1 份，奖励表直接写 gf_drip_coffee_box（据 Fishing.Tournament.daily-events.json:838-859）'
related:
  - 'gf_premium_coffee_beans'
  - 'gf_caviar'
  - 'gf_ocean_tear'
  - 'gf_pirate_gold_coin'
notes: '价格 358，占 2×3 格，类型 FOOD + LUXURY_ITEM；不能吃、市场挂单关闭；打捞时固定金档（CargoValueBand 3）（据 Fishing.Items.loot.json:122-137; Fishing.Gameplay.metadata.json:4896-4951; TackleShop/TidalExpeditionRuntime.cs:23371-23381）'
---
