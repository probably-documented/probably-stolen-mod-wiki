---
item_id: 'gf_military_drone'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '单件基础价 765 信用点，直接卖给商人就行；数据里没有拆解、加工或交付配方，价值全在买卖上'
    source: '据 Fishing.Items.loot.json:86-99; Fishing.Gameplay.metadata.json:4726-4795'
  - type: 'limit'
    text: '挂 WEAPON 类型但 WeaponTemplateId 为空，不能当武器装备，也没有任何攻击或侦查功能；简介里的警务用途只是设定'
    source: '据 Fishing.Gameplay.metadata.json:4741-4745'
  - type: 'limit'
    text: '违禁品等级 2（contraband 挂接），按违禁品处理；它不属钓鱼结算的收藏品池，钓不上来，只能打捞'
    source: '据 Fishing.Items.loot.json:97-99; TackleShop.Mod.Items.Setup.Attachments/ContrabandAttachment.cs:9-12; TackleShop/TidalExpeditionRuntime.cs:4521-4526'
sources:
  - source: '远洋打捞（废弃小艇／幽灵船／隐藏出口）'
    detail: '作为 CollectibleSource 挂在废弃小艇、幽灵船、隐藏出口三类节点上，并在打捞规格表里登记为收藏品（Collectible，价值上限 1000）；没有 Fishing 标记，钓鱼结算不会出（据 TackleShop/TidalExpeditionRuntime.cs:4521-4526,4602,15684-15691）'
    probability: '待补充：节点内按打捞档位权重抽，源码没有给这单件的固定百分比'
related:
  - 'gf_military_radio'
  - 'gf_advanced_ammunition_parts'
  - 'gf_moonshine_runner'
  - 'gf_ocean_tear'
notes: '价格 765，占 3×3 格，类型 WEAPON；违禁品等级 2；打捞结算固定鱼舱价值档 5（最高档，IsFixedPinkCargo）（据 Fishing.Items.loot.json:86-99; TackleShop/TidalExpeditionRuntime.cs:4521-4526,23406-23437）'
---
