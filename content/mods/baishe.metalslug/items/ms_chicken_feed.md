---
item_id: 'ms_chicken_feed'
mod: 'baishe.metalslug'
usage:
  - type: 'drag-target'
    text: '放进鸟窝当鸡的口粮: 每份 300 热量, 正好够成鸡一天的消耗, 鸡仔一天只要 180'
    source: '据 MsFoodNutritionRules.cs:9 与 MsChicken.cs:568-585'
  - type: 'eat'
    text: '本身也是 FOOD, 玩家自己吃按 300 热量结算'
    source: '据 MsItemCatalog.cs:14, 236 与 MsFoodNutritionRules.cs:9'
  - type: 'process'
    text: '食人花每晚吃 1 份生草剂产 2 份饲料; 输出区放不下就暂停, 且不消耗生草剂'
    source: '据 MsChickenFarm.cs:61-64, 89-126'
  - type: 'mod'
    text: 'crafted 类: 不进随机掉落表, 也不进小卖部货单, 只能靠食人花产'
    source: '据 MsSupply.cs:165-183'
sources:
  - source: '食人花产出'
    detail: '食人花 ms_man_eater 每晚把 1 份生草剂变成 2 份鸡饲料, 内部 6×2, 放不下就整批作废且不耗料 (据 MsChickenFarm.cs:61-64, 89-126)'
    probability: '固定 2 份'
related:
  - 'ms_man_eater'
  - 'ms_item_062'
  - 'ms_chicken'
  - 'ms_bird_nest'
  - 'ms_cabbage'
notes: '2×2 格, 价格 30, 热量 300; 不进掉落表也不在小卖部货单里 (据 MsItemCatalog.cs:14; MsSupply.cs:165-183)。'
---
