---
item_id: 'gf_blazing_chili_pepper'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '腌制鱼肉用的辣味调料：普通辣味鱼肉配方里可选加 1 份（品质 +2、价值 +30%）；「高级辣味鱼肉（火爆辣椒）」配方则必须放 1 份，效果同样是品质 +2、价值 +30%'
    source: '据 TackleShop.assets.fish_processing.json:550-600,1537-1580; TackleShop/FishCanRecipeRules.cs:12-14'
  - type: 'process'
    text: '罐装鱼罐头时按辣味调料计入评分：每份调料让评分 +1（最多算 2 份），适合辣味的鱼种还会因鱼本身再加分，成品价按材料价 ×（1+评分/10）结算'
    source: '据 TackleShop/FishCanBatchCore.cs:37-44,64-73; TackleShop/FishCanRecipeRules.cs:22-59'
  - type: 'limit'
    text: '不能直接吃：ConsumableKind 为 None、热量 0，只作为调料存在，基础价 15 信用点'
    source: '据 Fishing.Items.seasoning.json:51-59; Fishing.Gameplay.metadata.json:3082-3143'
sources:
  - source: '渔具铺货架与威利终端'
    detail: '夜间渔具铺初始上架 5 份；威利终端把火爆辣椒列为调料（supplies），购买配额无限（每天最多 999 份），单价 15（据 TackleShop/Runtime.cs:44-55; TackleShop/WillyTerminalShopRuntime.cs:11; TackleShop/TerminalPurchaseQuota.cs:25,34-40）'
related:
  - 'gf_chili_pepper'
  - 'gf_spicy_pickled_fish'
  - 'gf_sealed_can'
  - 'gf_canned_goods_rack'
notes: '价格 15，占 1×1 格，类型 HOUSEHOLD_GOOD；不能直接食用（ConsumableKind=None，热量 0）；只在腌制与罐装里当辣味调料（据 Fishing.Items.seasoning.json:51-59; Fishing.Gameplay.metadata.json:3082-3143）'
---
