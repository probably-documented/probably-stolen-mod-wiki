---
item_id: 'gf_ferrite_jellyfish_fillet'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'eat'
    text: '食物，带 MEAT_FOOD_TAG；热量按切块：tiny 100、small 200、normal 400、large 900 千卡'
    source: '据 TackleShop.Mod.Items.Fish/FishCuts.cs:134-135; Fishing.Fish.fish.json:695-716'
  - type: 'sell'
    text: '鱼肉单价约 72.45 信用点/公斤，按重量结算，品质与养殖加成再乘系数；罐头适性标准份量 773 克'
    source: '据 TackleShop/NativeFishMeatPrices.cs:26,60-83; TackleShop/NativeFishMeatEconomyRuntime.cs:148-173'
  - type: 'process'
    text: '可继续进小鱼/大鱼罐头的罐装配方：罐装接受鱼肉，按所属鱼种归为盐渍适性；进封装罐头腌制时，水母片不再吃整鱼那 -2 品质、-30% 价值的惩罚'
    source: '据 TackleShop.Mod.Items.Canning/CanInputReader.cs:109-133; TackleShop/FishCanRecipeRules.cs:28-45; TackleShop.assets.fish_processing.json:437,784,1104,1424,1762'
sources:
  - source: '处理铁氧体水母'
    detail: '用刀具处理铁氧体水母时，各尺寸的原版鱼块（eel_fillet 与 small_eel_fillet）都会归并成同一件锈金水母片，并沿用它自己的名字、图标与标签（据 TackleShop.Mod.Items.Fish/FishCuts.cs:30-70,96-146）'
related:
  - 'gf_ferrite_jellyfish'
  - 'gf_ferrite_jellyfish_roe'
  - 'gf_ferrite_jellyfish_fry'
  - 'gf_ferrite_granules'
notes: '占 1×1 格，类型 FOOD，带 MEAT_FOOD_TAG；贴图、占格与简介沿用原版 small_eel_fillet，本仓库读不到原版物品数据；鱼肉单价约 72.45/公斤，参考份量 773 克；tiny 切块 100 千卡（据 TackleShop.Mod.Items.Fish/FishCuts.cs:96-146; Fishing.Fish.fish.json:695-716; TackleShop/NativeFishMeatPrices.cs:26）'
---
