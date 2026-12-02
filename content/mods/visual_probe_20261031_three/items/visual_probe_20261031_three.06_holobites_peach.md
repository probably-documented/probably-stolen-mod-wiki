---
item_id: 'visual_probe_20261031_three.06_holobites_peach'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 250, 桃子派风味甜品糊, 非罐头非肉类; 品类只有 FOOD / TREAT, 撕开包装直接吸食, 走原版进食流程'
    source: '据 ItemCatalog.cs:453-459、ItemCatalog.cs:2070'
  - type: 'use'
    text: '定义里 Chill=true, 机器冰箱 IsChillable 判为 false 时由补丁接手返回 true, 所以这袋甜品糊能进冰箱冷藏; 同组三件全带这个标记'
    source: '据 ItemCatalog.cs:460、ChillablePatch.cs:5-11'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 21, 占 2×3 格; 顾客带着原版 FOOD 报价上门时按原版流程结算, 音效按软包装走 InitCartonBox'
    source: '据 ItemCatalog.cs:453-456、ItemCatalog.cs:2058-2063、ItemCatalog.cs:2095-2098'
sources:
  - source: '食物商贩换货'
    detail: '拾荒者食物摊、小偷食物摊、拾荒者杂货摊的进货入口被挂上补丁: 顾客带单件原版 FOOD/BREVAGE 来报价时, 按 mod 与原版的件数配平决定是否换成 mod 物品, 再按 Weight 加权抽一件. 这件 Weight 8, 是三件全息小吃与可颂、麦丽豆同处的低权重档(据 VendorSpawning.cs:76-99、VendorSpawning.cs:401-475、BalancePolicy.cs:11-21、NpcOrdinaryPool.cs:10-22、ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(mod 与原版数量持平时)'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Holobites Peach Pie Dessert Paste」刷一件到背包; 退役物品不注册这个入口, 背包放不下时余量会被销毁(据 ItemModule.cs:38-50、ItemModule.cs:78-120)'
related:
  - 'visual_probe_20261031_three.07_holobites_grape'
  - 'visual_probe_20261031_three.08_holobites_mint'
  - 'visual_probe_20261031_three.15_organic_strawberry'
  - 'visual_probe_20261031_three.14_allfoods_peach'
notes: '价格 21, 占 2×3 格(宽 2 × 高 3), 热量 250, 非罐头非肉类(Canned=false, Meat=false), 商贩池权重 8; Chill=true, IsDrink=false. 品类只标 FOOD / TREAT, 不带 PROCESSED_FOOD, 与「有」机食品那几袋甜品糊的分档不同(据 ItemCatalog.cs:445-465、ItemDef.cs:43-53).'
---
