---
item_id: 'gf_rans_nightmare_fillet'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'eat'
    text: '食物，带 MEAT_FOOD_TAG；热量按切块：tiny 200、small 400、normal 1000、large 2600 千卡，鱼片重量按该切块热量占整鱼热量的比例分配'
    source: '据 TackleShop.Mod.Items.Fish/FishCuts.cs:96-146; Fishing.Fish.fish.json:841-882; TackleShop.Logic.Items.Fish/FishMaterialRules.cs:7-11'
  - type: 'process'
    text: '罐装的五套鱼肉配方都把它登记为可选鱼肉原料；鱼种适性为辣味，梦魇鱼片本身没有额外加减分，比直接腌整鱼（每份 -2 品质、价值 -80%）划算'
    source: '据 TackleShop.assets.fish_processing.json:473,820,1140,1460,1798; TackleShop/FishCanRecipeRules.cs:54-56'
  - type: 'sell'
    text: '按重量计价 68.75 信用点/公斤，罐头适性标准份量为 2400 克；品质等级还会按 1/1.1/1.25/1.5/2.0 倍重估'
    source: '据 TackleShop/NativeFishMeatPrices.cs:30; TackleShop.Mod.Items.Fish/FishPrices.cs:168-192; TackleShop/FishingQualityRuntime.cs:31'
sources:
  - source: '处理拉恩的噩梦'
    detail: '用刀具处理拉恩的噩梦时，四个尺寸的原版鱼块都会归并成同一件梦魇鱼片，并沿用它自己的名字与 1×1 图标（据 TackleShop.Mod.Items.Fish/FishCuts.cs:30-71,96-146; Fishing.Fish.products.json:1-12）'
related:
  - 'gf_rans_nightmare'
  - 'gf_rans_nightmare_roe'
  - 'gf_rans_nightmare_fry'
  - 'gf_nightmare_sac'
  - 'gf_empty_can_small'
notes: '占 1×1 格，类型 FOOD，带 MEAT_FOOD_TAG；肉价 68.75/公斤，标准份量 2400 克；数据里的物品参数取自 tiny 切块贴图（据 Fishing.Fish.sprites.json:906-907; TackleShop/NativeFishMeatPrices.cs:30）'
---
