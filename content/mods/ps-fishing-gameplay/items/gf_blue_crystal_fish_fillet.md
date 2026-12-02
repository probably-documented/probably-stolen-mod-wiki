---
item_id: 'gf_blue_crystal_fish_fillet'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'eat'
    text: '食物，带 MEAT_FOOD_TAG；热量按切块：tiny 200、small 400、normal 800、large 2000 千卡'
    source: '据 TackleShop.Mod.Items.Fish/FishCuts.cs:134-135; Fishing.Fish.fish.json:455-474'
  - type: 'process'
    text: '鱼片可以继续进罐装或腌制配方：罐装流程接受鱼肉，按肉种归类；鱼片本身不再区分尺寸'
    source: '据 TackleShop.Mod.Items.Canning/CanInputReader.cs:109-133'
sources:
  - source: '处理蓝晶鱼'
    detail: '用刀具处理蓝晶鱼时，各尺寸的原版鱼块（large_fish_fillet 等）都会归并成同一件蓝晶鱼片，并沿用它自己的名字、图标与标签（据 TackleShop.Mod.Items.Fish/FishCuts.cs:30-70,96-146）'
related:
  - 'gf_blue_crystal_fish'
  - 'gf_blue_crystal_fish_roe'
  - 'gf_blue_crystal_fish_fry'
  - 'gf_spicy_pickled_fish'
notes: '占 1×1 格，类型 FOOD；简介、风味与价格沿用原版 tiny_fish_fillet，本仓库读不到原版物品数据，价格待补充；kcal 取决于切块大小（据 TackleShop.Mod.Items.Fish/FishCuts.cs:96-146; Fishing.Fish.fish.json:455-474）'
---
