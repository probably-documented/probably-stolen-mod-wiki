---
item_id: 'gf_electronic_shackle'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '单件基础价 50 信用点，可以当家用杂物或材料卖掉；数据里没有使用、加工它的配方，价值只体现在买卖上'
    source: '据 Fishing.Items.loot.json:155-166; Fishing.Gameplay.metadata.json:5010-5035'
  - type: 'limit'
    text: '远征打捞里归为收藏品（Collectible），打捞价值上限 1000，不按普通材料结算；没有违禁等级，可以正常持有'
    source: '据 TackleShop/TidalExpeditionRuntime.cs:4552-4557,4607'
sources:
  - source: '远洋打捞（漂浮物/残骸）'
    detail: '出海时只在漂浮物（Floating）与残骸（Debris）两类节点出现，这两类节点在钓鱼模式下同样开放（Fishing=true）；出现概率待补充'
    probability: '逐节点权重待补充（据 TackleShop/TidalExpeditionRuntime.cs:4552-4557）'
related:
  - 'gf_pirate_gold_coin'
  - 'gf_ocean_tear'
  - 'gf_military_radio'
  - 'gf_advanced_ammunition_parts'
notes: '价格 50，占 2×2 格，类型 HOUSEHOLD_GOOD + MATERIAL；打捞归类为收藏品，价值上限 1000（据 Fishing.Items.loot.json:155-166; TackleShop/TidalExpeditionRuntime.cs:4607）'
---
