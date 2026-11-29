---
item_id: 'gf_heat_gland'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '切火山鱼时按整鱼体重出货：floor(体重 ÷ 1000) 份，500–1500 克的火山鱼多数 0–1 份；穆斯贝尔之子按 1800 克 1 份，1200–1799 克不出、1800 克以上 1 份，与切出几块肉无关'
    source: '据 Fishing.Fish.products.json:19-24,61-66; TackleShop.Mod.Items.Fish/FishExtraProducts.cs:9-34; TackleShop.Logic.Items.Fish/FishHarvestRules.cs:59-62; Fishing.Fish.fish.json:167-180'
  - type: 'craft'
    text: '加工台配方：闪光弹（1 份 + 2 助熔剂 + 1 废金属）、管制化学用品（1 份 + 1 酒瓶 + 1 助熔剂）、助熔剂（5 份 + 15 助熔剂）、强效鱼肉糜（1 份 + 1 鱼肉糜，需解锁高级鱼饵）'
    source: '据 Fishing.Items.station.json:111-131,133-153,507-522,911-928'
  - type: 'sell'
    text: '按重量计价：560 信用点/公斤（25–75 克），单份约 14–42 信用点；威利的收鱼预约会收鱼材料，并给货加 -15 折扣特性'
    source: '据 Fishing.Items.food-weight-tools.json:136-156; TackleShop/WillyFishBuyerRuntime.cs:22-31,265-276'
sources:
  - source: '处理火山鱼 / 穆斯贝尔之子'
    detail: '把带鱼种来源的整鱼切片时按体重结算副产物，腺体直接进产物区，不占主肉块数；火山鱼与穆斯贝尔之子都用同一条副产物表（据 Fishing.Fish.products.json:19-24,61-66; TackleShop.Mod.Items.Fish/FishExtraProducts.cs:9-34）'
related:
  - 'gf_volcanic_fish'
  - 'gf_muspels_son'
  - 'gf_processing_station'
  - 'gf_ice_crystal'
notes: '价格按重量 560/公斤（25–75 克），基础 Value 60；占 1×1 格，类型 MATERIAL；热量 1 千卡/公斤（据 Fishing.Items.food-weight-tools.json:136-156）'
---
