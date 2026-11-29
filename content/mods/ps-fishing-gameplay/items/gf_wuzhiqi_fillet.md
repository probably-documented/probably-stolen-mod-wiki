---
item_id: 'gf_wuzhiqi_fillet'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'eat'
    text: '食物，带 MEAT_FOOD_TAG；热量按切块：tiny 300、small 500、normal 1100、large 2900 千卡'
    source: '据 TackleShop.Mod.Items.Fish/FishCuts.cs:96-146; Fishing.Fish.fish.json:736-757'
  - type: 'process'
    text: '五套罐装配方都把它登记为可选鱼肉，且不加不减品质与价值；因此整鱼进罐要吃的 -2 品质、-80% 价值惩罚可以靠先切片绕开'
    source: '据 TackleShop.assets.fish_processing.json:446,793,1113,1433,1771; TackleShop.assets.fish_processing.json:293,622,951,1280,1600'
  - type: 'sell'
    text: '按重量计价 88.71 信用点/公斤，标准份量 2435 克；品质等级仍按 1.0/1.1/1.25/1.5/2.0 倍重估'
    source: '据 TackleShop/NativeFishMeatPrices.cs:27; TackleShop.Mod.Items.Fish/FishPrices.cs:168-192; TackleShop/FishingQualityRuntime.cs:31'
sources:
  - source: '处理无支祁'
    detail: '用刀具处理无支祁时，large_fish_fillet、fish_fillet、small_fish_fillet、tiny_fish_fillet 四种原版鱼块都归并成同一件碧澜鱼片，并沿用它的名字、图标与标签；无支祁没有额外产物（据 TackleShop.Mod.Items.Fish/FishCuts.cs:30-71,96-146; Fishing.Fish.products.json:1-9）'
related:
  - 'gf_wuzhiqi'
  - 'gf_wuzhiqi_roe'
  - 'gf_wuzhiqi_fry'
  - 'gf_empty_can_small'
notes: '占 1×1 格，类型 FOOD，带 MEAT_FOOD_TAG；肉价 88.71/公斤，标准份量 2435 克；数据里的物品参数取自 tiny 切块贴图（据 Fishing.Fish.sprites.json:1098-1101; TackleShop/NativeFishMeatPrices.cs:27）'
---
