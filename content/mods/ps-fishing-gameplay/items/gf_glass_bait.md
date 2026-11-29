---
item_id: 'gf_glass_bait'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '出海用：双击把实物转进出航装备库，记录耐久 15；只对巨型鱼影生效，成功率提高 25 个百分点，普通鱼点和血色鱼影不加'
    source: '据 Fishing.Items.bait.json:54-79; TackleShop.Logic.Items/BaitRules.cs:26-43; TackleShop/FishingBaitRuntime.cs:103-128,146-166'
  - type: 'use'
    text: '拾荒用：拖进随身鱼竿的鱼饵槽，把彩虹鱼、玻璃鱼在该钓点里的权重各加 6；每轮消耗 1 点耐久，上鱼率固定 50%，不改变那条 50% 判定'
    source: '据 TackleShop/FishingBaitRuntime.cs:246-250,285-322; TackleShop/SimpleFishingRuntime.cs:17,384-386,469'
  - type: 'craft'
    text: '加工台合成：玻璃碎片×3 出 1 个琉璃鱼饵，不需要先解锁高级鱼饵；它又是持久、强效两档的原料（持久再加玻璃碎片×3，强效加透明膜×1，这两档要高级鱼饵解锁）'
    source: '据 Fishing.Items.station.json:700-711,928-960; Fishing.Gameplay.metadata.json:2630-2661'
sources:
  - source: '加工台合成'
    detail: '玻璃碎片×3 即时合成 1 个，配方在加工台的基础鱼饵列表里（据 Fishing.Items.station.json:700-711）'
  - source: '威利渔具铺货架'
    detail: '基础鱼饵每次上架 3 个，单价按物品价值 60 信用点（据 TackleShop/SimpleFishingRuntime.cs:474-477; Fishing.Items.bait.json:60）'
  - source: '出海港口装备单'
    detail: '港口装备单单独卖 60 信用点，买下直接加入出航装备库（据 TackleShop/TidalExpeditionRuntime.cs:22214）'
  - source: '斗鱼比赛奖励（主题「玻璃」）'
    detail: '40 天一轮里循环第 17 天的 theme_047：冠军 2 个、亚军 1 个，四强没有（据 Fishing.Tournament.daily-events.json:376-399）'
related:
  - 'gf_glass_fish'
  - 'gf_rainbow_fish'
  - 'gf_durable_glass_bait'
  - 'gf_strong_glass_bait'
notes: '价格 60，占 1×1 格，类型 FOOD，带 FISHING_BAIT；基础上限耐久 15；拾荒与出海的耐久不共用（实物各自扣），拾荒每轮固定 1 点（据 Fishing.Items.bait.json:54-79; TackleShop/FishingBaitRuntime.cs:255-275,285-300）'
---
