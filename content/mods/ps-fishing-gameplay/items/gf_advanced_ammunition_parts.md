---
item_id: 'gf_advanced_ammunition_parts'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '单件基础价 760 信用点，可以当贵重品卖掉；数据里没有使用或加工它的配方，价值只体现在买卖上'
    source: '据 Fishing.Items.loot.json:209-221; Fishing.Gameplay.metadata.json:5180-5235'
  - type: 'limit'
    text: '违禁品等级 3（ContrabandLevel=3），是严禁持有的违禁品；在远征打捞目录里归为收藏品（Collectible），不按普通材料结算'
    source: '据 Fishing.Gameplay.metadata.json:5219; TackleShop/TidalExpeditionRuntime.cs:4610'
sources:
  - source: '远洋打捞（漂流货箱/废弃小艇/隐藏出口）'
    detail: '出海远征时只在漂流货箱、废弃小艇、隐藏出口这三类节点的战利品里随机出现，归入收藏品货类；出现概率待补充（据 TackleShop/TidalExpeditionRuntime.cs:4565-4570,4610）'
related:
  - 'gf_military_radio'
  - 'gf_aming_sunshine_potato_mine'
  - 'gf_automated_defibrillator'
notes: '价格 760，占 3×2 格，类型 WEAPON；违禁品等级 3；没有医疗、食用或加工用途（据 Fishing.Gameplay.metadata.json:5180-5235; Fishing.Items.loot.json:209-221）'
---
