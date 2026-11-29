---
item_id: 'gf_nightmare_sac'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '加工台的「梦魇尘（梦魇囊）」配方只用 1 个梦魇囊，即时加工出 1 份原版梦魇尘（nightmare_dust）；不要求高级鱼饵，也不消耗容器'
    source: '据 Fishing.Items.station.json:998-1008; Fishing.Gameplay.metadata.json:2765-2788'
  - type: 'sell'
    text: '威利上门收鱼时把梦魇囊算作鱼材料，收货时给它挂 -15 的折扣特性，成交按折扣后的价值结算；每次预约要等 3 天'
    source: '据 TackleShop/WillyFishBuyerRuntime.cs:27-31,265-275'
  - type: 'limit'
    text: '只能卖钱或做梦魇尘：只挂 MATERIAL 与 WEIGHTED_ITEM，热量 1 千卡/公斤、没有 food 附件，不能吃'
    source: '据 Fishing.Items.food-weight-tools.json:340-359; Fishing.Gameplay.metadata.json:5236-5295'
sources:
  - source: '处理拉恩的噩梦'
    detail: '用刀具处理拉恩的噩梦时额外产出梦魇囊，每 2400 克鱼体出 1 个；整鱼体重 1800–3000 克，所以一条只出 0–1 个，满 2400 克才够 1 个（据 Fishing.Fish.products.json:67-72; TackleShop.Mod.ItemHooks/FilletProductsPatch.cs:13-22; TackleShop.Logic.Items.Fish/FishHarvestRules.cs:59-62; Fishing.Fish.fish.json:842-864）'
related:
  - 'gf_rans_nightmare'
  - 'gf_rans_nightmare_fillet'
  - 'gf_processing_station'
  - 'gf_powder_nightmare'
notes: '价格按重量 300 信用点/公斤，单件 90–150 克（约 27–45 信用点）；占 2×1 格，类型 MATERIAL + WEIGHTED_ITEM；数据里的 Value 36 是基准值，实际按重量报价（据 Fishing.Items.food-weight-tools.json:340-359; Fishing.Gameplay.metadata.json:5236-5295）'
---
