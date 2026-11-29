---
item_id: 'gf_solid_gold_lighter'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '基础价值 100 信用点；LUXURY_ITEM 与 HOUSEHOLD_GOOD，ConsumableKind=None、热量 0，不能吃也不能当工具用，只能卖或当藏品摆着'
    source: '据 Fishing.Items.loot.json:104-120; Fishing.Gameplay.metadata.json:4781-4837'
  - type: 'limit'
    text: '单格价值只有 25（100 摊到 2×2），按打捞的价值密度落在 1 档；而钓鱼结算的收藏品只从 2–5 档里抽，所以它虽然登记了钓鱼收藏品标记，实际钓不到，只能靠打捞'
    source: '据 TackleShop/TidalExpeditionRuntime.cs:4527-4533,15734-15746,23349-23369'
  - type: 'limit'
    text: '没有配方、加工与交付用途；打捞规格把它归为收藏品，价值上限 1000，本体 100 在线上，不会因为超限被剔出候选'
    source: '据 TackleShop/TidalExpeditionRuntime.cs:4591-4603; Fishing.Items.loot.json:104-120'
sources:
  - source: '远洋打捞（漂流货箱、废弃船、幽灵沉船、隐藏点）'
    detail: '收藏品表登记的四个节点，地点权重 1；它是 1 档普通物资，按打捞档位抽取，不出现在其它节点（据 TackleShop/TidalExpeditionRuntime.cs:4527-4533,23349-23369,16325-16356）'
related:
  - 'gf_pirate_gold_coin'
  - 'gf_gilded_card'
  - 'gf_olivia_champagne'
  - 'gf_eleanor_pocket_watch'
notes: '价格 100，占 2×2 格；类型 LUXURY_ITEM 与 HOUSEHOLD_GOOD，ContrabandLevel=0，没有附加标签与挂接逻辑（据 Fishing.Items.loot.json:104-120; Fishing.Gameplay.metadata.json:4781-4837）'
---
