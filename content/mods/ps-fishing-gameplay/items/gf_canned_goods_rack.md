---
item_id: 'gf_canned_goods_rack'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '存放鱼罐头、腌制鱼肉和风干架；正在加工的鱼罐头每过一个游戏日把完成日提前 1 天，最少隔夜完成'
    source: '据 TackleShop.Logic.Items/CannedRackRules.cs:7-16; TackleShop/CannedRackProcessingRuntime.cs:75-130'
  - type: 'limit'
    text: '只收带 GF_CANNED_STORAGE 标签的东西：小鱼/大鱼罐头（含空罐）、盐渍/辣味/油浸鱼肉、风干架；内部 16×16 格'
    source: '据 TackleShop/CannedRackNativeRuntime.cs:50-63; Fishing.Items.storage.json:28-52'
sources:
  - source: '威利渔具铺（鱼王奖励后）'
    detail: '完成鱼王相关剧情（EffectiveStage ≥ 5）后，渔具铺/终端货架上架 1 件，价格 450 信用点；之前不卖（据 TackleShop/StoryRuntime.cs:127; TackleShop/Runtime.cs:64,115-122; Fishing.Items.storage.json:33）'
related:
  - 'gf_fish_can_small'
  - 'gf_fish_can_large'
  - 'gf_spicy_pickled_fish'
  - 'gf_drying_rack'
notes: '价格 450，占 4×4 格；类型 STORAGE，容器 16×16，只允许 GF_CANNED_STORAGE 标签；货架同一物品存量上限 2 件（据 Fishing.Items.storage.json:28-52; TackleShop/Runtime.cs:115-125）'
---
