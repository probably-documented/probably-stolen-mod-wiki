---
item_id: 'gf_chili_pepper'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '辣味鱼肉的必需调料：1 份鱼或鱼肉加 1–2 份辣椒，每份辣椒品质 +1、不额外加价值；整道工序 2 个游戏日，重量保留 90%，品质阈值 3，达标再给 25% 价值加成'
    source: '据 TackleShop.assets.fish_processing.json:549-583'
  - type: 'process'
    text: '罐装鱼罐头时算辣味调料：每份让评分 +1（最多算 2 份），适合辣味的鱼种还会按件数再加分，成品价 = 材料价 ×（1 + 评分 ÷ 10）'
    source: '据 TackleShop/FishCanRecipeRules.cs:12-14,22-59; TackleShop/FishCanBatchCore.cs:37-44,64-73'
  - type: 'limit'
    text: '不能直接吃：ConsumableKind 为 None、热量 0，只作为调料存在，基础价 5 信用点'
    source: '据 Fishing.Items.seasoning.json:35-48; Fishing.Gameplay.metadata.json:3021-3079'
sources:
  - source: '夜间渔具铺货架'
    detail: '初始上架 10 份，单价 5 信用点；辣味调料三种里最便宜的一种（据 TackleShop/Runtime.cs:44-55）'
  - source: '威利终端（supplies）'
    detail: '作为调料在终端无限量出售（每天最多 999 份），单价 5；与火爆辣椒、盐、鱼油同属辣/盐/油调料组（据 TackleShop/WillyTerminalShopRuntime.cs:11; TackleShop/TerminalPurchaseQuota.cs:25-42）'
related:
  - 'gf_blazing_chili_pepper'
  - 'gf_spicy_pickled_fish'
  - 'gf_fish_can_small'
  - 'gf_salt'
  - 'gf_canned_goods_rack'
notes: '价格 5，占 1×1 格，类型 HOUSEHOLD_GOOD；不能直接食用（ConsumableKind=None，热量 0）；与火爆辣椒同归辣路线，罐装时两者可互换但加成幅度不同（据 Fishing.Items.seasoning.json:35-48; Fishing.Gameplay.metadata.json:3021-3079; TackleShop/FishCanRecipeRules.cs:12-14）'
---
