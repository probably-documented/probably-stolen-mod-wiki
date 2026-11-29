---
item_id: 'gf_ferrite_granules'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '在加工台用「能量电池（铁氧体颗粒）」配方：1 份铁氧体颗粒 + 1 个普通电子元件 → 1 颗能量电池'
    source: '据 Fishing.Items.station.json:1029-1046'
  - type: 'sell'
    text: '按重量 330 信用点/公斤，单份 60–100 克约 20–33 信用点；威利的鱼货收购清单也收它'
    source: '据 Fishing.Items.food-weight-tools.json:384-399; TackleShop/WillyFishBuyerRuntime.cs:27-31,205-225'
  - type: 'limit'
    text: '材料，不能直接吃；只能靠片鱼取得：野生铁氧体水母 600–1000 克，按每 800 克折 1 份向下取整，多数只有 0–1 份'
    source: '据 Fishing.Fish.products.json:79-84; TackleShop.Mod.Items.Fish/FishExtraProducts.cs:10-33; TackleShop.Logic.Items.Fish/FishHarvestRules.cs:59-62'
sources:
  - source: '片铁氧体水母的副产物'
    detail: '在处理台把铁氧体水母片成鱼排时附带产出，按体重每 800 克折 1 份（GramsPerUnit=800）；养殖到 1000 克才能稳定出 1 份，野生水母 600 克时可能一份都没有'
    probability: '产出份数 = floor(体重 ÷ 800)（据 Fishing.Fish.products.json:79-84; Fishing.Fish.profiles.json:946-960; TackleShop.Mod.Items.Fish/FishExtraProducts.cs:10-33）'
related:
  - 'gf_ferrite_jellyfish'
  - 'gf_energy_fish'
  - 'gf_powder_ember'
notes: '按重量 330/公斤，单份 60–100 克约 20–33 信用点；占 1×1 格，类型 MATERIAL，手感 Tiny（据 Fishing.Items.food-weight-tools.json:384-399）'
---
