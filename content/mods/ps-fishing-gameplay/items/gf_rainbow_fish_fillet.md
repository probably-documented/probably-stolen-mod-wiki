---
item_id: 'gf_rainbow_fish_fillet'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'eat'
    text: '食物，带 MEAT_FOOD_TAG；热量按切块：tiny 100、small 200、normal 400、large 1000 千卡，鱼片重量按该切块热量占整鱼热量的比例分配'
    source: '据 TackleShop.Mod.Items.Fish/FishCuts.cs:96-146; Fishing.Fish.fish.json:360-401; TackleShop.Logic.Items.Fish/FishMaterialRules.cs:7-11'
  - type: 'process'
    text: '罐装的五套鱼肉配方（腌制、辣味、油浸与两个高级版）都把它登记为可选鱼肉原料；鱼种适性为盐渍，但彩虹鱼片本身没有额外加减分，只能吃到配方本身的分数'
    source: '据 TackleShop.assets.fish_processing.json:392,739,1059,1379,1717; TackleShop/FishCanRecipeRules.cs:39-44'
  - type: 'sell'
    text: '按重量计价 41.18 信用点/公斤，罐头适性标准份量为 510 克；品质等级还会按 1/1.1/1.25/1.5/2.0 倍重估'
    source: '据 TackleShop/NativeFishMeatPrices.cs:21; TackleShop.Mod.Items.Fish/FishPrices.cs:168-192; TackleShop/FishingQualityRuntime.cs:31'
sources:
  - source: '处理彩虹鱼'
    detail: '用刀具处理彩虹鱼时，四个尺寸的原版鱼块都会归并成同一件彩虹鱼 鱼肉，并沿用它自己的名字与 1×1 图标；彩虹鱼没有额外副产品（据 TackleShop.Mod.Items.Fish/FishCuts.cs:30-71,96-146; Fishing.Fish.products.json:1-12）'
related:
  - 'gf_rainbow_fish'
  - 'gf_rainbow_fish_roe'
  - 'gf_rainbow_fish_fry'
  - 'gf_empty_can_small'
notes: '占 1×1 格，类型 FOOD，带 MEAT_FOOD_TAG；肉价 41.18/公斤，标准份量 510 克；数据里的物品参数取自 tiny 切块贴图（据 Fishing.Fish.sprites.json:882-883; TackleShop/NativeFishMeatPrices.cs:21）'
---
