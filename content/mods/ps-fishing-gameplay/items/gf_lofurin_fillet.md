---
item_id: 'gf_lofurin_fillet'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'eat'
    text: '食物，带 MEAT_FOOD_TAG；热量按切块：tiny 200、small 300、normal 600、large 1500 千卡'
    source: '据 TackleShop.Mod.Items.Fish/FishCuts.cs:96-146; Fishing.Fish.fish.json:895-917'
  - type: 'process'
    text: '罐装的五套鱼肉配方（腌制、辣味、油浸与两个高级版）都把 gf_lofurin_fillet 登记为可选鱼肉原料；鱼种适性为盐渍，腌制配方得分最高'
    source: '据 TackleShop.assets.fish_processing.json:482,829,1149,1469,1807; TackleShop/FishCanRecipeRules.cs:37-44'
  - type: 'sell'
    text: '按重量 371.64 信用点/公斤，品质倍率 1.0–2.0；切块越大切出的鱼片越重，单件价格随重量走'
    source: '据 TackleShop/NativeFishMeatPrices.cs:31; TackleShop.Mod.Items.Fish/FishPrices.cs:170-197'
sources:
  - source: '处理落芙鳞'
    detail: '用刀具处理落芙鳞时，四个尺寸的原版鱼块（large_fish_fillet / fish_fillet / small_fish_fillet / tiny_fish_fillet）都会归并成同一件绯瓣鱼片，并沿用它自己的名字（item.gf_lofurin_fillet.name=绯瓣鱼片）与 1×1 图标（据 TackleShop.Mod.Items.Fish/FishCuts.cs:30-71,96-146）'
related:
  - 'gf_lofurin'
  - 'gf_lofurin_roe'
  - 'gf_lofurin_fry'
  - 'gf_sealed_can'
notes: '占 1×1 格，类型 FOOD，带 MEAT_FOOD_TAG；价格按重量 371.64/公斤；数据里的物品参数取自 tiny 切块贴图（据 Fishing.Fish.sprites.json:787-788; TackleShop/NativeFishMeatPrices.cs:31）'
---
