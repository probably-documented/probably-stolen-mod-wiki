---
item_id: 'gf_aming_sunshine_potato_mine'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '单件基础价 666 信用点，作为收藏品出售；数据里没有配方、食用或加工用途'
    source: '据 Fishing.Items.loot.json:244-258; Fishing.Gameplay.metadata.json:5725-5780'
  - type: 'limit'
    text: '远征里固定算最高货值档（IsFixedPinkCargo 让货值档直接返回 5），适合当高价战利品带回'
    source: '据 TackleShop/TidalExpeditionRuntime.cs:4599,23406-23416'
sources:
  - source: '远洋打捞（隐藏出口/幽灵船）'
    detail: '出海远征时只在隐藏出口与幽灵船两类节点的战利品里随机出现，归入收藏品货类；单次数量与出现概率待补充（据 TackleShop/TidalExpeditionRuntime.cs:4470-4474,4599）'
related:
  - 'gf_iridescent_moxiao_egg'
  - 'gf_automated_defibrillator'
  - 'gf_advanced_ammunition_parts'
notes: '价格 666，占 2×2 格，类型 LUXURY_ITEM；货值固定为最高档，不受价值密度计算影响（据 Fishing.Gameplay.metadata.json:5725-5780; TackleShop/TidalExpeditionRuntime.cs:23406-23416）'
---
