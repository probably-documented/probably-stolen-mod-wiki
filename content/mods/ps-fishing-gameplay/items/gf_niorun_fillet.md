---
item_id: 'gf_niorun_fillet'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'eat'
    text: '食物，带 MEAT_FOOD_TAG；热量按切块 tiny 200、small 400、normal 900、large 2300 千卡'
    source: '据 TackleShop.Mod.Items.Fish/FishCuts.cs:134-135; Fishing.Fish.fish.json:1002-1020'
  - type: 'sell'
    text: '鱼肉单价约 265.53 信用点/公斤，按重量结算，品质与养殖加成再乘系数；罐头适性标准份量 1755 克'
    source: '据 TackleShop/NativeFishMeatPrices.cs:34; TackleShop/NativeFishMeatEconomyRuntime.cs:88-113'
  - type: 'process'
    text: '进罐装配方时整鱼与鱼片都收，鱼种适合盐渍；封装罐头的腌制与油浸配方也把紫辉鱼片列在可选鱼肉里'
    source: '据 TackleShop/FishCanRecipeRules.cs:35-45; TackleShop.Mod.Items.Canning/CanInputReader.cs:109-133; TackleShop.assets.fish_processing.json:905-1030'
sources:
  - source: '处理尼奥伦'
    detail: '用刀具处理尼奥伦时，各尺寸的原版鱼块（large_fish_fillet 等）都会归并成同一件紫辉鱼片，并沿用它自己的名字、图标与标签（据 TackleShop.Mod.Items.Fish/FishCuts.cs:30-70,96-146）'
related:
  - 'gf_niorun'
  - 'gf_niorun_roe'
  - 'gf_niorun_fry'
  - 'gf_salted_fish'
  - 'gf_spectral_wing_membrane'
notes: '占 1×1 格，类型 FOOD，带 MEAT_FOOD_TAG；贴图、占格与简介沿用原版 tiny_fish_fillet，本仓库读不到原版物品数据，基准价格待补充；鱼肉单价约 265.53/公斤、参考份量 1755 克，tiny 切块 200 千卡（据 TackleShop.Mod.Items.Fish/FishCuts.cs:96-146; Fishing.Fish.fish.json:1002-1020; TackleShop/NativeFishMeatPrices.cs:34）'
---
