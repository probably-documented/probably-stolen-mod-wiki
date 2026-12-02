---
item_id: 'gf_spectral_wing_membrane'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '加工台的「同步神经活性香水（幽翼膜）」：幽翼膜×1 加净水囊×1 和原版酒精 rubbing_alcohol×1，即时出成品；这条配方不需要先解锁高级鱼饵，另一条同名配方走透明膜，产出同一件神经活性香水'
    source: '据 Fishing.Items.station.json:1008-1030; Fishing.Gameplay.metadata.json:2791-2825'
  - type: 'sell'
    text: '按重量计价：每公斤 1000 信用点；单片 96–192 克，约合 96–192 信用点，是尼奥伦身上单价最高的部分'
    source: '据 Fishing.Items.food-weight-tools.json:362-380'
  - type: 'sell'
    text: '威利上门收鱼材料时把幽翼膜算作鱼材料，可以和其它鱼器官一起卖给他；预约后隔天到店，卖完有 3 天冷却'
    source: '据 TackleShop/WillyFishBuyerRuntime.cs:27-31,203-220'
sources:
  - source: '剖尼奥伦'
    detail: '切尼奥伦时的额外产物，按体重每 1800 克出 1 张（整数除法）：1200–1799 克的成鱼没有，1800–2400 克固定 1 张；与鱼片一起在切鱼结算时进产出格，用刀处理整鱼即可（据 Fishing.Fish.products.json:73-77; TackleShop.Mod.Items.Fish/FishExtraProducts.cs:10-25; TackleShop.Logic.Items.Fish/FishHarvestRules.cs:59-62）'
related:
  - 'gf_niorun'
  - 'gf_niorun_fillet'
  - 'gf_purification_sac'
  - 'gf_processing_station'
notes: '价格按重量 1000/公斤（96–192 克）；占 2×2 格，类型 MATERIAL；热量 1/公斤，不能吃；物品定义里的 Value 144 只是没有重量时的基准（据 Fishing.Items.food-weight-tools.json:362-380）'
---
