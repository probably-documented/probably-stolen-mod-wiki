---
item_id: 'gf_purifier_fish_meat'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'eat'
    text: '食物，带 MEAT_FOOD_TAG；热量按切块：tiny 200、small 300、normal 600、large 1400 千卡，鱼片重量按该切块热量占整鱼热量的比例分配，不是按块数分'
    source: '据 TackleShop.Mod.Items.Fish/FishCuts.cs:96-146; Fishing.Fish.fish.json:125-166; TackleShop.Logic.Items.Fish/FishMaterialRules.cs:7-11'
  - type: 'process'
    text: '罐装的五套鱼肉配方（腌制、辣味、油浸与两个高级版）都把它登记为可选鱼肉原料；鱼种适性为盐渍，在腌制与高级腌制里每份加 1 点品质、价值 +60%，辣味与油浸两项没有加成'
    source: '据 TackleShop.assets.fish_processing.json:275,703,1014,1262,1681; TackleShop/FishCanRecipeRules.cs:37-44'
  - type: 'sell'
    text: '按重量计价 76.31 信用点/公斤，罐头适性标准份量为 747 克；品质等级还会按 1/1.1/1.25/1.5/2.0 倍重估'
    source: '据 TackleShop/NativeFishMeatPrices.cs:16; TackleShop.Mod.Items.Fish/FishPrices.cs:168-192; TackleShop/FishingQualityRuntime.cs:31'
sources:
  - source: '处理净水鱼'
    detail: '用刀具处理净水鱼时，四个尺寸的原版鱼块（large_fish_fillet / fish_fillet / small_fish_fillet / tiny_fish_fillet）都会归并成同一件净水鱼片，并沿用它自己的名字与 1×1 图标；体重满 800 克还会额外切出 1 个净水囊（800 克/件，400–799 克不出）（据 TackleShop.Mod.Items.Fish/FishCuts.cs:30-71,96-146; Fishing.Fish.products.json:8,13-18; TackleShop.Logic.Items.Fish/FishHarvestRules.cs:59-62）'
related:
  - 'gf_purifier_fish'
  - 'gf_purifier_fish_roe'
  - 'gf_purifier_fish_fry'
  - 'gf_purification_sac'
  - 'gf_empty_can_small'
notes: '占 1×1 格，类型 FOOD，带 MEAT_FOOD_TAG；肉价 76.31/公斤，标准份量 747 克；数据里的物品参数取自 tiny 切块贴图（据 Fishing.Fish.sprites.json:858-859; TackleShop/NativeFishMeatPrices.cs:16）'
---
