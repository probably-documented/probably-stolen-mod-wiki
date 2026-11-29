---
item_id: 'gf_purple_fillet'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'eat'
    text: '食物，带 MEAT_FOOD_TAG；独角剑鱼的鱼肉热量按原值 ×2 结算：tiny 2800、small 5400、normal 10800、large 26800 千卡'
    source: '据 TackleShop.Mod.Items.Fish/FishCuts.cs:96-146; TackleShop/NativeFishMaterialRuntime.cs:134-139; Fishing.Fish.fish.json:319-359'
  - type: 'process'
    text: '罐装的五套鱼肉配方都把它登记为可选鱼肉，但它每份扣 2 点品质、价值 -90%，是全套配方里最差的填料；鱼种适性为辣味，换整鱼腌制同样会被大幅扣分'
    source: '据 TackleShop.assets.fish_processing.json:284,613,942,1271,1591; TackleShop/FishCanRecipeRules.cs:47-56'
  - type: 'sell'
    text: '按重量计价 7.14 信用点/公斤，罐头适性标准份量 9460 克；切块越大切出的鱼片越重，品质等级仍按 1/1.1/1.25/1.5/2.0 倍重估'
    source: '据 TackleShop/NativeFishMeatPrices.cs:20; TackleShop.Mod.Items.Fish/FishPrices.cs:168-192; TackleShop/FishingQualityRuntime.cs:31'
sources:
  - source: '处理独角剑鱼'
    detail: '用刀具处理独角剑鱼时，各尺寸鱼块（large_fish_fillet / fish_fillet / small_fish_fillet / small_eel_fillet）都会归并成同一件紫色鱼片；体重满 9500 克还会额外切出 1 个剑鱼吻突（9500 克/件，4–9.5 公斤不出）（据 TackleShop.Mod.Items.Fish/FishCuts.cs:30-71,96-146; Fishing.Fish.products.json:7,37-42; TackleShop.Logic.Items.Fish/FishHarvestRules.cs:59-62）'
related:
  - 'gf_horned_swordfish'
  - 'gf_horned_swordfish_roe'
  - 'gf_horned_swordfish_fry'
  - 'gf_swordfish_rostrum'
  - 'gf_empty_can_small'
notes: '占 1×1 格，类型 FOOD，带 MEAT_FOOD_TAG；肉价仅 7.14/公斤，标准份量 9460 克；数据里的物品参数取自 tiny 切块贴图（据 Fishing.Fish.sprites.json:738-739; TackleShop/NativeFishMeatPrices.cs:20）'
---
