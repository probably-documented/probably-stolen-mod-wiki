---
item_id: 'gf_premium_coffee_beans'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '基础价值 600 信用点；作为 LUXURY_ITEM 不走市场挂单，只能按物品价值直接出售或留作收藏'
    source: '据 Fishing.Items.loot.json:139-152; Fishing.Gameplay.metadata.json:4953-5017'
  - type: 'showcase'
    text: '远洋打捞的收藏品：只挂在冷藏箱与幽灵船两种节点上，并在 260 条打捞规格表里登记为 Collectible，最高价值上限 1000'
    source: '据 TackleShop/TidalExpeditionRuntime.cs:4547-4551,4606,889'
  - type: 'limit'
    text: '不能当食物吃、也不走市场挂单：ConsumableKind 为 None、热量 0、ExchangeEnabled=false，只挂 FOOD 与 LUXURY_ITEM 两个品类'
    source: '据 Fishing.Gameplay.metadata.json:4953-5017; TackleShop/FishingItemLocalization.cs:17'
sources:
  - source: '远洋打捞（冷藏箱 / 幽灵船）'
    detail: '作为 CollectibleSource 挂在 ColdBox 与 GhostShip 两种节点上，打捞规格登记为 Collectible、最高价值 1000；600 的价值除以 2×3 格得到货值密度 100，按 CargoValueBand 落到第 4 档（红档）（据 TackleShop/TidalExpeditionRuntime.cs:4547-4551,4606,23434-23448）'
    probability: '待补充：节点内按打捞档位权重抽，源码没有给这单件的固定百分比'
related:
  - 'gf_drip_coffee_box'
  - 'gf_caviar'
  - 'gf_ocean_tear'
  - 'gf_military_radio'
notes: '价格 600，占 2×3 格，类型 FOOD + LUXURY_ITEM；不能吃、市场挂单关闭；打捞价值上限 1000，货值分档 4（据 Fishing.Items.loot.json:139-152; Fishing.Gameplay.metadata.json:4953-5017; TackleShop/TidalExpeditionRuntime.cs:23434-23448）'
---
