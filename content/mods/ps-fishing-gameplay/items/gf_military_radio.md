---
item_id: 'gf_military_radio'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '单件基础价 888 信用点，比军用无人机（765）更贵；数据里没有通讯、改装或任务接口，只能当贵重品卖'
    source: '据 Fishing.Items.loot.json:190-203; Fishing.Gameplay.metadata.json:5124-5185'
  - type: 'limit'
    text: '挂 WEAPON 类型但 WeaponTemplateId 为空，不能当武器装备；简介里「能发送多种频率信号」没有对应玩法'
    source: '据 Fishing.Gameplay.metadata.json:5139-5143'
  - type: 'limit'
    text: '违禁品等级 3（contraband 挂接），比军用无人机的 2 级更高；同样不在钓鱼收藏品池里，只能打捞'
    source: '据 Fishing.Items.loot.json:201-203; TackleShop.Mod.Items.Setup.Attachments/ContrabandAttachment.cs:9-12; TackleShop/TidalExpeditionRuntime.cs:4558-4564'
sources:
  - source: '远洋打捞（废弃小艇／平台／幽灵船／隐藏出口）'
    detail: '作为 CollectibleSource 挂在废弃小艇、平台、幽灵船、隐藏出口四类节点上，并在打捞规格表里登记为收藏品（Collectible，价值上限 1000）；比无人机多一个平台节点（据 TackleShop/TidalExpeditionRuntime.cs:4558-4564,4609）'
    probability: '待补充：节点内按打捞档位权重抽，源码没有给这单件的固定百分比'
related:
  - 'gf_military_drone'
  - 'gf_advanced_ammunition_parts'
  - 'gf_moonshine_runner'
  - 'gf_electronic_shackle'
notes: '价格 888，占 3×3 格，类型 WEAPON；违禁品等级 3；打捞结算固定鱼舱价值档 5（最高档，IsFixedPinkCargo）（据 Fishing.Items.loot.json:190-203; TackleShop/TidalExpeditionRuntime.cs:4558-4564,23406-23437）'
---
