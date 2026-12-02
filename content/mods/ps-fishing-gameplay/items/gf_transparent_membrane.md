---
item_id: 'gf_transparent_membrane'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '切玻璃鱼时按整鱼体重出膜：floor(体重 ÷ 250) 张；玻璃鱼体重 100–400 克，所以 100–249 克出 0 张、250–400 克出 1 张，和切出几块肉无关'
    source: '据 Fishing.Fish.products.json:31-34; TackleShop.Mod.Items.Fish/FishExtraProducts.cs:9-34; TackleShop.Logic.Items.Fish/FishHarvestRules.cs:59-62; Fishing.Fish.fish.json:249-266'
  - type: 'craft'
    text: '加工台配方：琉璃鱼饵×1 + 透明鱼膜×1 做强效琉璃鱼饵（需高级鱼饵解锁）；单张膜也能直接换刮刮乐，或参与同步神经活性香水、永恒焕活精华液、蓝血（2 张）、紫外线灯'
    source: '据 Fishing.Items.station.json:206-225,245-264,470-486,487-506,632-643,947-960'
  - type: 'sell'
    text: '按重量计价：3200 信用点/公斤，15–60 克折 48–192 信用点，实际价格随重量浮动'
    source: '据 Fishing.Items.food-weight-tools.json:181-196'
sources:
  - source: '处理玻璃鱼'
    detail: '用刀具切带鱼种来源的玻璃鱼时按体重结算副产物，膜直接进产物区，不占主肉块数；玻璃鱼本身极小，通常整条只出 0–1 张（据 Fishing.Fish.products.json:31-34; TackleShop.Mod.Items.Fish/FishExtraProducts.cs:9-34; Fishing.Fish.fish.json:249-266）'
related:
  - 'gf_glass_fish'
  - 'gf_glass_fish_fillet'
  - 'gf_glass_bait'
  - 'gf_strong_glass_bait'
  - 'gf_processing_station'
notes: '数据价格为空，运行时按 3200 信用点/公斤重算（基础 Value 60）；占 2×2 格，类型 MATERIAL；15–60 克（据 Fishing.Items.food-weight-tools.json:181-196）'
---
