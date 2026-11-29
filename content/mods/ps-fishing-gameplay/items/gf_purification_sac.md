---
item_id: 'gf_purification_sac'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '加工台的核心鱼器官材料：1 个做免疫宁注射器，3 个做高级滤水器，2 个做净水器，1 个做永恒焕活精华液，另有幽翼膜版的同步神经活性香水也要 1 个'
    source: '据 Fishing.Items.station.json:157-177,245-265,267-282,284-307,1010-1030'
  - type: 'sell'
    text: '威利上门收鱼材料时按鱼材料收购；平时按重量计价，每公斤 225 信用点，32–96 克约合 7–22 信用点'
    source: '据 TackleShop/WillyFishBuyerRuntime.cs:27-31,205-227; Fishing.Items.food-weight-tools.json:129-134'
  - type: 'limit'
    text: '不能直接吃：类型只有 MATERIAL（加载时去掉 SUBSTANCE），热量 1/公斤，也没有医疗模板可用'
    source: '据 TackleShop.Mod.Items.Setup/ItemCategoryUpgrade.cs:9-18; Fishing.Items.food-weight-tools.json:115-134'
sources:
  - source: '切净水鱼'
    detail: '净水鱼的额外产物，每 800 克体重出 1 枚（400–799 克为 0 枚，800–1200 克为 1 枚）；切鱼结算时与鱼肉一起放进产出格（据 Fishing.Fish.products.json:13-17; TackleShop.Mod.Items.Fish/FishExtraProducts.cs:10-25; TackleShop.Logic.Items.Fish/FishHarvestRules.cs:59-62）'
related:
  - 'gf_purifier_fish'
  - 'gf_purifier_fish_meat'
  - 'gf_processing_station'
  - 'gf_fish_oil'
notes: '价格按重量 225/公斤（32–96 克）；占 2×1 格，类型 MATERIAL；热量 1/公斤，不能吃（据 Fishing.Items.food-weight-tools.json:115-134; TackleShop.Mod.Items.Setup/ItemCategoryUpgrade.cs:9-18）'
---
