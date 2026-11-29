---
item_id: 'gf_gold'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '按重量计价：8000 信用点/公斤；单份 15–50 克，约 120–400 信用点，是黄金鱼身上最值钱的部分'
    source: '据 Fishing.Items.food-weight-tools.json:228-246'
  - type: 'sell'
    text: '威利上门收鱼时把黄金算作鱼材料，可以随其它鱼材料一起卖给他；预约后隔天到店，卖完有 3 天冷却'
    source: '据 TackleShop/WillyFishBuyerRuntime.cs:14-31,209-220'
  - type: 'limit'
    text: '只是材料与奢侈品：物品定义只挂 LUXURY_ITEM 与 MATERIAL、没有 FOOD 类型，既不能吃也不能罐装；配方表里也没有消耗黄金的合成配方，能做的只有卖掉或存放'
    source: '据 Fishing.Items.food-weight-tools.json:228-246'
sources:
  - source: '剖黄金鱼'
    detail: '剖鱼时按体重每 650 克产 1 份黄金（整数除法）；黄金鱼体重 300–1000 克，所以满 650 克的个体才出 1 份，低于 650 克没有（据 Fishing.Fish.products.json:43-47; TackleShop.Mod.Items.Fish/FishExtraProducts.cs:15-33; TackleShop.Logic.Items.Fish/FishHarvestRules.cs:59-62）'
related:
  - 'gf_golden_fish'
  - 'gf_golden_fish_fillet'
  - 'gf_blue_crystal_fish'
  - 'gf_ice_crystal'
notes: '占 2×2 格，类型 LUXURY_ITEM + MATERIAL；按重量 8000/公斤，单份 15–50 克；物品定义里的基础 Value 是 200，实际成交按重量（据 Fishing.Items.food-weight-tools.json:228-246; Fishing.Gameplay.metadata.json:3946）'
---
