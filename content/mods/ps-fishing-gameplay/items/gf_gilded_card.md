---
item_id: 'gf_gilded_card'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '基础价值 75 信用点，当收藏品卖掉即可；数据里没有配方，也没有交付或任务把它当材料'
    source: '据 Fishing.Items.ordinary.json:18-33'
  - type: 'showcase'
    text: '摆在家里当装饰：挂 LUXURY_ITEM 与 HOUSEHOLD_GOOD 两个品类，适合放在柜子或桌上；除展示与出售外没有其他用途'
    source: '据 Fishing.Items.ordinary.json:18-33'
  - type: 'limit'
    text: '打捞目录给收藏品的价值上限是 1000，本体 75 在线上，所以能作为普通收藏品进打捞候选；它同时带 Fishing 标记，钓鱼结算时也能出'
    source: '据 TackleShop/TidalExpeditionRuntime.cs:4508-4514,4600,15684-15691'
sources:
  - source: '远洋打捞（漂流货箱、残骸、幽灵船、隐藏出口）'
    detail: '作为 CollectibleSource 挂在四种节点上，并登记进打捞规格表（Collectible，价值上限 1000）（据 TackleShop/TidalExpeditionRuntime.cs:4508-4514,4600）'
    probability: '待补充：节点内按打捞档位权重抽，源码没有给这单件的固定百分比'
  - source: '出海钓鱼藏品'
    detail: 'CollectibleSource 的 Fishing 标记为 true，进入钓鱼结算的收藏品候选池，钓上来后按 LootRecord 生成实物（据 TackleShop/TidalExpeditionRuntime.cs:15684-15691,15709,15743）'
related:
  - 'gf_pirate_gold_coin'
  - 'gf_eleanor_pocket_watch'
  - 'gf_olivia_champagne'
  - 'gf_solid_gold_lighter'
notes: '价格 75，占 1×2 格，类型 LUXURY_ITEM 与 HOUSEHOLD_GOOD；没有附加标签和挂接逻辑，简介里的上层区来历只是设定（据 Fishing.Items.ordinary.json:18-33）'
---
