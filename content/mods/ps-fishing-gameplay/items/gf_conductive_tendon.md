---
item_id: 'gf_conductive_tendon'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '切光鱼时的副产物：每 2750 克整鱼产出 1 份，向下取整，与切出几块肉无关；1500–4000 克的光鱼通常 0–1 份，5500 克才 2 份'
    source: '据 Fishing.Fish.products.json:25-30; TackleShop.Mod.Items.Fish/FishExtraProducts.cs:9-34; TackleShop.Logic.Items.Fish/FishHarvestRules.cs:59-62; Fishing.Fish.fish.json:208-221'
  - type: 'craft'
    text: '加工台的核心电子材料：1 份可做电击枪（另需 2 电线）、能量电池（另需普通电子元件）、手电筒（另需废金属）；2 份做能量电池2型；3 份做自充能量电池；还用于脉冲卫士电击枪、眩晕警棍与强效闪光鱼饵'
    source: '据 Fishing.Items.station.json:68-110,342-375,430-467,980-995'
  - type: 'sell'
    text: '按重量计价：每公斤 120 信用点（180–480 克），单份约 22–58 信用点；威利的收鱼预约也会收这类鱼材料，并给货加 -15 的折扣特性'
    source: '据 Fishing.Items.food-weight-tools.json:158-179; TackleShop/WillyFishBuyerRuntime.cs:27-31,265-275'
sources:
  - source: '处理光鱼'
    detail: '把光鱼（gf_electric_eel）切片时按整鱼体重结算副产物，floor(体重 ÷ 2750) 就是导电鱼筋份数，不需要先定位部位，也不扣主肉块数'
    probability: '光鱼 1500–4000 克，多数 0–1 份；按体重线性增长（据 Fishing.Fish.products.json:25-30; Fishing.Fish.fish.json:219-221; TackleShop.Logic.Items.Fish/FishHarvestRules.cs:59-62）'
related:
  - 'gf_electric_eel'
  - 'gf_transparent_membrane'
  - 'gf_heat_gland'
  - 'gf_processing_station'
  - 'gf_glass_fish'
notes: '价格按重量 120/公斤（180–480 克），基础 Value 70；占 1×1 格，类型 MATERIAL。描述里的「光鱼」就是 gf_electric_eel（Lightfish），不是铜线鳗（据 Fishing.Items.food-weight-tools.json:158-179; Fishing.Fish.fish.json:208-215）'
---
