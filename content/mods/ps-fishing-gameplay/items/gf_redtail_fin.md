---
item_id: 'gf_redtail_fin'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '加工台配方「高级涡轮增压器」：涡轮增压器×1 + 赤尾尾鳍×1 + 普通电子元件×1 + 金属锭×1，即时完成'
    source: '据 Fishing.Items.station.json:404-428; Fishing.Gameplay.metadata.json:1625-1639'
  - type: 'sell'
    text: '按重量计价：60 信用点/公斤，单片重 120–360 克，约合 7–22 信用点'
    source: '据 Fishing.Items.food-weight-tools.json:274-292'
  - type: 'process'
    text: '剖开赤尾鱼时按体重给：每满 2000 克出 1 片，1000–1999 克的赤尾鱼剖不出尾鳍'
    source: '据 Fishing.Fish.products.json:55-60; TackleShop.Mod.Items.Fish/FishExtraProducts.cs:9-40; TackleShop.Logic.Items.Fish/FishHarvestRules.cs:59-62'
sources:
  - source: '处理赤尾鱼'
    detail: '赤尾鱼是少数带额外产物的鱼：剖开时按 2000 克/片生成尾鳍，产物和鱼片一起结算，鱼本身的重量不会被尾鳍分走（据 Fishing.Fish.products.json:55-60; TackleShop.Mod.Items.Fish/FishExtraProducts.cs:9-40）'
related:
  - 'gf_redtail_fish'
  - 'gf_redtail_fish_fillet'
  - 'gf_redtail_fish_roe'
  - 'gf_processing_station'
notes: '按重量 60 信用点/公斤（120–360 克），单片约 7–22 信用点；占 2×2 格，类型 MATERIAL，没有食物标签（据 Fishing.Items.food-weight-tools.json:274-292）'
---
