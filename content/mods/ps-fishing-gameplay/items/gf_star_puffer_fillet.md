---
item_id: 'gf_star_puffer_fillet'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'eat'
    text: '食物，带 MEAT_FOOD_TAG；热量按切块 tiny 100、small 200、normal 300、large 700 千卡'
    source: '据 TackleShop.Mod.Items.Fish/FishCuts.cs:134-135; Fishing.Fish.fish.json:775-798'
  - type: 'sell'
    text: '鱼肉按重量报价 93.51 信用点/公斤，品质与养殖加成再乘系数；罐头适性参考份量 524 克，折算约 49 信用点'
    source: '据 TackleShop/NativeFishMeatPrices.cs:28; TackleShop.Mod.Items.Fish/FishPrices.cs:176-192'
  - type: 'process'
    text: '整鱼与鱼片都能进罐装配方，鱼种按默认油浸适性计分；封装罐头的腌制与辣味配方也收鱼片，鱼片不会吃到整鱼的扣分（辣味配方对整条星星豚扣 5% 价值，鱼片没有）'
    source: '据 TackleShop.Mod.Items.Canning/CanInputReader.cs:100-140; TackleShop/FishCanRecipeRules.cs:22-58; TackleShop.assets.fish_processing.json:648-662,1122-1136'
sources:
  - source: '处理星星豚'
    detail: '用刀具处理星星豚时，各尺寸原版鱼块（large_fish_fillet 等）都会归并成同一件星星鱼片，并沿用它自己的名字、图标与标签；鱼肉价按母本品质与养殖加成结算（据 TackleShop.Mod.Items.Fish/FishCuts.cs:30-70,96-146; TackleShop.Mod.Items.Fish/FishPrices.cs:176-192）'
related:
  - 'gf_star_puffer'
  - 'gf_star_puffer_roe'
  - 'gf_star_puffer_fry'
  - 'gf_spicy_pickled_fish'
notes: '占 1×1 格，类型 FOOD，带 MEAT_FOOD_TAG；图标、简介与基准价格沿用原版 tiny_fish_fillet，本仓库读不到原版物品数据，基准价待补充；kcal 取决于切块大小（据 TackleShop.Mod.Items.Fish/FishCuts.cs:96-146; Fishing.Fish.fish.json:775-798）'
---
