---
item_id: 'gf_caviar'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'story'
    text: '斗鱼赛「幸运罐头杯」的奖品：冠军 825 信用点 + 鱼子酱 ×1，亚军 360 信用点 + 鱼子酱 ×1，四强只有 155 信用点'
    source: '据 Fishing.Tournament.daily-events.json:861-876'
  - type: 'sell'
    text: '威利上门收鱼时把鱼子酱算作鱼材料，并给这件货挂 -15 的折扣特性，成交价按折扣后的价值结算'
    source: '据 TackleShop/WillyFishBuyerRuntime.cs:27-31,265-275'
  - type: 'limit'
    text: '不能吃、也不走市场挂单：ConsumableKind 为 None、热量 0、ExchangeEnabled=false，基础价值 0；只挂 FOOD 与 LUXURY_ITEM 两个品类'
    source: '据 Fishing.Items.loot.json:68-84; Fishing.Gameplay.metadata.json:4669-4724'
sources:
  - source: '斗鱼赛（主题「食品公司试吃会」）'
    detail: '冠军与亚军各得 1 份；奖励表里的物品 id 写作 caviar（没有 gf_ 前缀），本 mod 的物品定义是 gf_caviar，对应同一件鱼子酱（据 Fishing.Tournament.daily-events.json:861-876; TackleShop.localization.zh.json:1443-1444,2201-2203）'
    probability: '冠军、亚军各 1 份；四强没有'
related:
  - 'gf_premium_coffee_beans'
  - 'gf_drip_coffee_box'
  - 'gf_ocean_tear'
  - 'gf_pirate_gold_coin'
  - 'gf_advanced_ammunition_parts'
notes: '价格 0，占 2×2 格，类型 FOOD + LUXURY_ITEM；不能吃、市场挂单关闭；打捞表、掉落表和商店货架都没有 gf_caviar 的产出条目，唯一来源是斗鱼赛奖品（据 Fishing.Items.loot.json:68-84; Fishing.Gameplay.metadata.json:4669-4724; Fishing.Tournament.daily-events.json:861-876）'
---
