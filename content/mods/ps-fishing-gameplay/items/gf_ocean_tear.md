---
item_id: 'gf_ocean_tear'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '基准价值 1000，是远洋收藏品里最高的一档；没有配方、不能吃，用途只有卖钱或留作收藏'
    source: '据 Fishing.Items.loot.json:173-189; Fishing.Gameplay.metadata.json:5067-5123'
  - type: 'limit'
    text: '只挂 LUXURY_ITEM 与 MATERIAL，ConsumableKind=None、热量 0、市场挂单关闭；打捞节点表里它的来源列表是空的，只能在钓鱼判定里出'
    source: '据 Fishing.Gameplay.metadata.json:5067-5123; TackleShop/TidalExpeditionRuntime.cs:4557'
sources:
  - source: '远洋钓鱼（档 5 收藏品）'
    detail: '每次起竿会按稀有档判定额外收藏品；档 5 概率 0.1%（扰动大于 90 时 0.3%），而钓鱼收藏池里档 5 只有海洋之泪，触发档 5 就必得 1 件'
    probability: '单次起竿 0.1%，高扰动 0.3%，且档 5 池只有这一件（据 TackleShop/TidalExpeditionRuntime.cs:15706-15746,23406-23432,23544-23590）'
related:
  - 'gf_pirate_gold_coin'
  - 'gf_olivia_champagne'
  - 'gf_gilded_card'
  - 'gf_solid_gold_lighter'
notes: '价格 1000，占 2×2 格；类型 LUXURY_ITEM 与 MATERIAL，不能吃、没有加工配方；打捞表里没有它的打捞点（来源数组为空），钓鱼是唯一来源（据 Fishing.Items.loot.json:173-189; Fishing.Gameplay.metadata.json:5067-5123; TackleShop/TidalExpeditionRuntime.cs:4557,4608）'
---
