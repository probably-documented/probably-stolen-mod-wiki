---
item_id: 'gf_ice_crystal'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '按重量计价：1600 信用点/公斤（75–225 克），单颗约 120–360 信用点；威利的收鱼预约会收这类鱼材料，并给货加 -15 折扣特性'
    source: '据 Fishing.Items.food-weight-tools.json:250-270; TackleShop/WillyFishBuyerRuntime.cs:22-31,265-276'
  - type: 'limit'
    text: '只作材料与奢侈品，不能吃：类型是 LUXURY_ITEM + MATERIAL，没有 FOOD，热量只有 1 千卡/公斤；加工台与养殖配方里也没有消耗它的条目'
    source: '据 Fishing.Items.food-weight-tools.json:250-270; TackleShop/FishingItemLocalization.cs:480-497'
sources:
  - source: '处理蓝晶鱼'
    detail: '切蓝晶鱼时按整鱼体重结算副产物：floor(体重 ÷ 1000)，500–1500 克的蓝晶鱼多数 0–1 颗，与切出几块肉无关（据 Fishing.Fish.products.json:49-54; TackleShop.Mod.Items.Fish/FishExtraProducts.cs:9-34; TackleShop.Logic.Items.Fish/FishHarvestRules.cs:59-62; Fishing.Fish.fish.json:439-448）'
related:
  - 'gf_blue_crystal_fish'
  - 'gf_blue_crystal_fish_fillet'
  - 'gf_blue_crystal_fish_roe'
  - 'gf_heat_gland'
notes: '价格按重量 1600/公斤（75–225 克），基础 Value 180；占 2×2 格，类型 LUXURY_ITEM + MATERIAL；热量 1 千卡/公斤（据 Fishing.Items.food-weight-tools.json:250-270）'
---
