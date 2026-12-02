---
item_id: 'gf_eleanor_pocket_watch'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '基础价值 325 信用点；除了当收藏品卖掉，没有配方、加工或交付用途'
    source: '据 Fishing.Items.ordinary.json:3-16; TackleShop/TidalExpeditionRuntime.cs:4501-4507,4597'
  - type: 'limit'
    text: '打捞目录给收藏品的价值上限是 1000，本体 325 在线上，所以只会作为普通收藏品出现在打捞候选里，不参与钓鱼掉落'
    source: '据 TackleShop/TidalExpeditionRuntime.cs:4501-4507,4573,4597'
  - type: 'story'
    text: '斗鱼比赛 40 天一轮里，循环第 2 天的 theme_031 冠军除 775 信用点外还会拿到 1 只怀表，亚军与四强只有信用点'
    source: '据 Fishing.Tournament.daily-events.json:29-46'
sources:
  - source: '远洋打捞（漂流货箱、沉船、幽灵船、隐藏出口）'
    detail: '登记为收藏品打捞来源，只在上述四种节点按权重 1 参与抽取，钓鱼节点不出（据 TackleShop/TidalExpeditionRuntime.cs:4501-4507,4573,16315-16340）'
  - source: '斗鱼比赛冠军奖励'
    detail: '循环第 2 天的 theme_031 冠军奖励 775 信用点加怀表×1（据 Fishing.Tournament.daily-events.json:29-46）'
related:
  - 'gf_duel_tournament_pass'
  - 'gf_pirate_gold_coin'
  - 'gf_gilded_card'
  - 'gf_olivia_champagne'
notes: '价格 325，占 2×2 格，类型 LUXURY_ITEM 与 HOUSEHOLD_GOOD；没有附加标签与挂接逻辑，简介里的上层区来历只是设定（据 Fishing.Items.ordinary.json:3-16）'
---
