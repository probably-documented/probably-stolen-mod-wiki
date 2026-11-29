---
item_id: 'gf_pirate_gold_coin'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '基准价值 200；LUXURY_ITEM 与 HOUSEHOLD_GOOD，ConsumableKind=None，热量 0，不能吃'
    source: '据 Fishing.Items.ordinary.json:35-43; Fishing.Gameplay.metadata.json:4839-4895'
  - type: 'story'
    text: '斗鱼赛「王老板发财杯」的冠军奖品：850 信用点加 1 枚；亚军 370、四强 160 都没有物品'
    source: '据 Fishing.Tournament.daily-events.json:53-72; TackleShop.localization.zh.json:1216,1438'
  - type: 'limit'
    text: '市场挂单关闭，也没有加工配方；收藏品表里它挂在打捞池，同时参与钓鱼收藏品判定'
    source: '据 Fishing.Gameplay.metadata.json:4839-4895; TackleShop/TidalExpeditionRuntime.cs:4534-4540'
sources:
  - source: '远洋打捞（漂浮物、沉船、幽灵沉船、隐藏点）'
    detail: '收藏品表里列出的四个打捞点，档位按价值密度算（据 TackleShop/TidalExpeditionRuntime.cs:4534-4540,4604）'
  - source: '斗鱼赛（主题「王老板发财杯」）'
    detail: '赛程第 3 天、40 天一轮，冠军 850 信用点加 1 枚（据 Fishing.Tournament.daily-events.json:2-4,53-72; TackleShop.localization.zh.json:1216,1438）'
related:
  - 'gf_olivia_champagne'
  - 'gf_ocean_tear'
  - 'gf_gilded_card'
  - 'gf_solid_gold_lighter'
notes: '价格 200，占 2×2 格；类型 LUXURY_ITEM 与 HOUSEHOLD_GOOD，不能吃；来源只有打捞收藏品与斗鱼赛冠军奖励（据 Fishing.Items.ordinary.json:35-43; Fishing.Gameplay.metadata.json:4839-4895）'
---
