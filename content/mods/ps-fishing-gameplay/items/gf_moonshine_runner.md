---
item_id: 'gf_moonshine_runner'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '单件基础价 340 信用点，直接卖给商人；数据里没有配方或任务把它当材料'
    source: '据 Fishing.Items.loot.json:3-18; Fishing.Gameplay.metadata.json:4329-4390'
  - type: 'showcase'
    text: '挂 LUXURY_ITEM 品类，可以摆在家里当收藏；酒瓶造型是 1×4 的红色啤酒瓶模板'
    source: '据 Fishing.Items.loot.json:3-18'
  - type: 'limit'
    text: '简介写 79 度，但数据里 ConsumableKind=None、热量 0、没有饥渴恢复，实际喝不了，也没有醒酒或醉酒效果'
    source: '据 Fishing.Gameplay.metadata.json:4344-4346'
sources:
  - source: '远洋打捞（漂浮物／废弃小艇／幽灵船）'
    detail: '作为 CollectibleSource 挂在漂浮物、废弃小艇、幽灵船三类节点上，并在打捞规格表里登记为收藏品（Collectible，价值上限 1000）；没有 Fishing 标记，钓鱼结算不会出（据 TackleShop/TidalExpeditionRuntime.cs:4481-4486,4594）'
    probability: '待补充：节点内按打捞档位权重抽，源码没有给这单件的固定百分比'
related:
  - 'gf_military_drone'
  - 'gf_military_radio'
  - 'gf_gilded_card'
  - 'gf_pirate_gold_coin'
notes: '价格 340，占 1×4 格，类型 SUBSTANCE + LUXURY_ITEM；打捞结算按密度 85 落在档 3，又因价值超过 250 升到鱼舱价值档 4，没有违禁等级（据 Fishing.Items.loot.json:3-18; TackleShop/TidalExpeditionRuntime.cs:23434-23452）'
---
