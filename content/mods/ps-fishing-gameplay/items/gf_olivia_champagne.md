---
item_id: 'gf_olivia_champagne'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '基准价值 260；SUBSTANCE 与 LUXURY_ITEM，ConsumableKind=None，不能喝，只能卖钱或收藏'
    source: '据 Fishing.Items.loot.json:52-68; Fishing.Gameplay.metadata.json:4612-4668'
  - type: 'story'
    text: '斗鱼赛「深空邀请赛」的冠军奖品：1075 信用点加 1 瓶；亚军 470、四强 200 都没有物品'
    source: '据 Fishing.Tournament.daily-events.json:238-258; TackleShop.localization.zh.json:1245,1467'
  - type: 'limit'
    text: '市场挂单关闭，也没有加工配方；收藏品表里它只挂在打捞池，不参与钓鱼档位判定'
    source: '据 Fishing.Gameplay.metadata.json:4612-4668; TackleShop/TidalExpeditionRuntime.cs:4515-4520'
sources:
  - source: '远洋打捞（冷藏箱、货箱、幽灵沉船）'
    detail: '收藏品表里列出的三个打捞点；档位按价值密度算，不属于钓鱼收藏品（据 TackleShop/TidalExpeditionRuntime.cs:4515-4520,4601）'
  - source: '斗鱼赛（主题「深空邀请赛」）'
    detail: '赛程第 11 天、40 天一轮，冠军 1075 信用点加 1 瓶（据 Fishing.Tournament.daily-events.json:2-4,238-258; TackleShop.localization.zh.json:1245,1467）'
related:
  - 'gf_pirate_gold_coin'
  - 'gf_ocean_tear'
  - 'gf_gilded_card'
  - 'gf_solid_gold_lighter'
notes: '价格 260，占 1×3 格；类型 SUBSTANCE 与 LUXURY_ITEM，热量 0、不能喝；来源只有打捞收藏品与斗鱼赛冠军奖励（据 Fishing.Items.loot.json:52-68; Fishing.Gameplay.metadata.json:4612-4668）'
---
