---
item_id: 'gf_shiny_bait'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '出海用：双击把实物转进出航装备库并保留剩余耐久 15；成功上鱼后宝箱概率直接加 15 个百分点，连钓档位的基础概率 5/7/9/12/15 会被抬到 20–30，但不改上鱼率也不挑鱼种'
    source: '据 Fishing.Items.bait.json:81-105; TackleShop/FishingBaitRuntime.cs:103-128,146-166; TackleShop.Logic.Items/BaitRules.cs:11-20; TackleShop/TidalExpeditionRuntime.cs:1678,4399'
  - type: 'use'
    text: '拾荒用：拖进随身鱼竿的鱼饵槽，把光鱼（电鳗）与赤尾鱼在该钓点的权重各加 8，每轮消耗 1 点耐久，上鱼率固定 50%；温泉排口还会额外多扣 1 点耐久'
    source: '据 TackleShop/FishingBaitRuntime.cs:241-253,278-300; TackleShop/SimpleFishingRuntime.cs:384-392,465-470; TackleShop/TidalExpeditionRuntime.cs:4387'
  - type: 'craft'
    text: '加工台合成：电线×1 加普通电子元件×1 即时出 1 个闪光鱼饵，基础鱼饵列表直接可做；再拿它加普通电子元件或导电肌腱，可分别做持久版与强效版，这两条要高级鱼饵解锁'
    source: '据 Fishing.Items.station.json:713-730,963-992; TackleShop/AdvancedBaitRecipeRuntime.cs:12,59-68'
sources:
  - source: '威利渔具铺简易鱼饵货架'
    detail: '基础鱼饵货架把闪光鱼饵算在非持久、非强效的基础档里，每次补 3 件，按物品价值 60 信用点出售（据 TackleShop/SimpleFishingRuntime.cs:236-239,474-477; TackleShop/Runtime.cs:98-110; Fishing.Items.bait.json:86）'
  - source: '远洋出航港口装备'
    detail: '出航整备的港口装备单卖 60 信用点，买下直接加入出航装备库的鱼饵位（据 TackleShop/TidalExpeditionRuntime.cs:22215）'
related:
  - 'gf_durable_shiny_bait'
  - 'gf_strong_shiny_bait'
  - 'gf_electric_eel'
  - 'gf_redtail_fish'
  - 'gf_processing_station'
notes: '价格 60，占 1×1 格，类型 FOOD，带 FISHING_BAIT；基础上限耐久 15，宝箱加成 15 个百分点；拾荒与出海的耐久各扣各的，拾荒每轮固定 1 点（据 Fishing.Items.bait.json:81-105; TackleShop/FishingBaitRuntime.cs:255-275,285-322）'
---
