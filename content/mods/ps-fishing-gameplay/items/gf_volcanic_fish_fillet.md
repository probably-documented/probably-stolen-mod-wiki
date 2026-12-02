---
item_id: 'gf_volcanic_fish_fillet'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'eat'
    text: '食物，带 MEAT_FOOD_TAG；热量按切块大小：large 2100、normal 900、small 500、tiny 300 千卡'
    source: '据 Fishing.Fish.fish.json:184-203; TackleShop.Mod.Items.Fish/FishCuts.cs:96-146'
  - type: 'sell'
    text: '鱼肉按重量卖：约 42.73 信用点/公斤，按实际重量结算；罐装折算时每份按 983 克参考份量计'
    source: '据 TackleShop/NativeFishMeatPrices.cs:17; TackleShop/NativeFishMeatEconomyRuntime.cs:83-113,142-176'
  - type: 'process'
    text: '可以继续进罐装：鱼肉按参考克重折算投料量，火山鱼本身归到辣味一档，和盐渍、油浸配方互斥'
    source: '据 TackleShop/NativeFishCanningRules.cs:42-80; TackleShop/FishCanRecipeRules.cs:47-50; TackleShop.Mod.Items.Fish/FishCuts.cs:39-71'
sources:
  - source: '处理火山鱼'
    detail: '用刀具处理带鱼种来源的火山鱼时，large、normal、small、tiny 四种鱼块都会归并成同一件火山鱼片，沿用原版鱼块的图标与 MEAT_FOOD_TAG，热量取对应切块（据 TackleShop.Mod.Items.Fish/FishCuts.cs:39-71,96-146; Fishing.Fish.fish.json:167-203）'
related:
  - 'gf_volcanic_fish'
  - 'gf_heat_gland'
  - 'gf_volcanic_fish_roe'
  - 'gf_powder_ember'
  - 'gf_sealed_can'
notes: '数据价格为空，运行时按约 42.73 信用点/公斤重算；占 1×1 格，类型 FOOD，带 MEAT_FOOD_TAG；参考份量 983 克（据 TackleShop/NativeFishMeatPrices.cs:17; Fishing.Fish.sprites.json:1074-1076）'
---
