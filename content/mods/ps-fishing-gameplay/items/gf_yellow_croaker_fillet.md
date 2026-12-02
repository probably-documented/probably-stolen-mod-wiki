---
item_id: 'gf_yellow_croaker_fillet'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'eat'
    text: '食物，带 MEAT_FOOD_TAG；热量按切块：tiny 200、small 300、normal 700、large 1800 千卡'
    source: '据 TackleShop.Mod.Items.Fish/FishCuts.cs:96-146; Fishing.Fish.fish.json:61-82'
  - type: 'process'
    text: '五套罐装配方都把它登记为可选鱼肉，品质与价值都不加不减；鱼片可按普通鱼肉填料进腌制、辣味、油浸和两种高级变体'
    source: '据 TackleShop.assets.fish_processing.json:338,685,996,1325,1663; TackleShop/FishCanRecipeRules.cs:22-58'
  - type: 'sell'
    text: '按重量计价 54.46 信用点/公斤，标准份量 1065 克；品质等级仍按 1.0/1.1/1.25/1.5/2.0 倍重估'
    source: '据 TackleShop/NativeFishMeatPrices.cs:14; TackleShop.Mod.Items.Fish/FishPrices.cs:168-192; TackleShop/FishingQualityRuntime.cs:31'
sources:
  - source: '处理大黄鱼'
    detail: '用刀具处理大黄鱼时，large_fish_fillet、fish_fillet、small_fish_fillet、tiny_fish_fillet 四种原版鱼块都归并成同一件黄鱼鱼片，并沿用它的名字、图标与标签；大黄鱼没有额外产物（据 TackleShop.Mod.Items.Fish/FishCuts.cs:30-71,96-146; Fishing.Fish.products.json:4）'
related:
  - 'gf_large_yellow_croaker'
  - 'gf_large_yellow_croaker_roe'
  - 'gf_large_yellow_croaker_fry'
  - 'gf_small_yellow_croaker_fillet'
  - 'gf_empty_can_small'
notes: '占 1×1 格，类型 FOOD，带 MEAT_FOOD_TAG；肉价 54.46/公斤，标准份量 1065 克；数据里的物品参数取自 tiny 切块贴图（据 Fishing.Fish.sprites.json:763-766; TackleShop/NativeFishMeatPrices.cs:14）'
---
