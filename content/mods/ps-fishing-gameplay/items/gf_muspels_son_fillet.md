---
item_id: 'gf_muspels_son_fillet'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'eat'
    text: '鱼肉，带 MEAT_FOOD_TAG；热量按切块：tiny 200、small 400、normal 800、large 2100 千卡'
    source: '据 TackleShop.Mod.Items.Fish/FishCuts.cs:134-135; Fishing.Fish.fish.json:936-955'
  - type: 'process'
    text: '可作为鱼肉原料进封装罐头的腌制、辣味、油浸、高级腌制、高级辣味配方（五种配方都把 gf_muspels_son_fillet 列为可选鱼肉）；封罐时该鱼种的推荐口味是辣味'
    source: '据 TackleShop.assets.fish_processing.json:491,838,1158,1478,1816; TackleShop/FishCanRecipeRules.cs:33-56'
  - type: 'sell'
    text: '按鱼肉计价 95.44 信用点/公斤，实际报价再乘品级倍率；单件重量跟着切块走'
    source: '据 TackleShop/NativeFishMeatPrices.cs:32; TackleShop.Mod.Items.Fish/FishPrices.cs:182-195'
sources:
  - source: '处理穆斯贝尔之子'
    detail: '用刀具处理整鱼时，large_fish_fillet、fish_fillet、small_fish_fillet、tiny_fish_fillet 四种原版切块都归并成同一件熔火鱼片，并沿用穆斯贝尔之子的鱼片名称、图标与 MEAT_FOOD_TAG（据 TackleShop.Mod.Items.Fish/FishCuts.cs:39-71,96-146）'
related:
  - 'gf_muspels_son'
  - 'gf_muspels_son_roe'
  - 'gf_muspels_son_fry'
  - 'gf_spicy_pickled_fish'
notes: '占 1×1 格，类型 FOOD，带 MEAT_FOOD_TAG；价格按 95.44 信用点/公斤结算，品质倍率 1.0–2.0；数据里的图标取自 tiny 切块，简介与风味继承原版 tiny_fish_fillet（据 TackleShop/NativeFishMeatPrices.cs:32; Fishing.Fish.sprites.json:811-816; TackleShop.Mod.Items.Fish/FishCuts.cs:96-146）'
---
