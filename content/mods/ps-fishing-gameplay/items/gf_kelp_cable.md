---
item_id: 'gf_kelp_cable'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '按重量计价：233 信用点/公斤；体重 400–800 克，单条约 93–186 信用点；机械鱼没有养殖加价，价格只随重量走'
    source: '据 Fishing.Fish.fish.json:588-600; TackleShop.Mod.Items.Fish/FishPrices.cs:83-90'
  - type: 'limit'
    text: '机械鱼：TankAllowed=false，不能入缸暂养或养殖；FishRegistry 注册时跳过机械鱼，因此它没有鱼卵、鱼苗与鱼肉切块，也进不了罐装和鱼粉机'
    source: '据 TackleShop.Mod.Items.Fish/FishRegistry.cs:93-145; TackleShop/FishingRulesRuntime.cs:20-23'
  - type: 'limit'
    text: '描述里的「排线材料」在加工台、风干架、罐装与鱼粉配方里都没有对应条目，实际用途只有当鱼获卖掉'
    source: '据 Fishing.Items.station.json（全表无该物品）; TackleShop.assets.fish_processing.json:24-203'
sources:
  - source: '铸星海域出海（机械鱼池）'
    detail: '在威利处花 2000 信用点买下铸星定位情报后，铸星海域所有渔具的鱼池只保留 8 种机械鱼，海带线缆是其中之一，基础权重 10；一竿抓 1/2/3 条取决于所选渔具'
    probability: '同池 8 种机械鱼权重各 10，实际命中还受鱼饵与海域修正（据 TackleShop/FishingRulesRuntime.cs:10,58-66; TackleShop/MechanicalPlanetIntelStoryRuntime.cs:12; Fishing.Gameplay.metadata.json:132,304,484,659）'
  - source: '简易拾荒钓鱼（铸星情报解锁后）'
    detail: '铸星情报解锁后机械鱼才补进随身拾荒池；海带线缆只在单日池（奇偶位 1）出现，先按 50% 判定上鱼，再按当日鱼种权重抽取'
    probability: '基础权重 10，机械鱼稀有度系数 20，是机械鱼里最高的一档（铜线鳗 16、芯片螃蟹 8）；每轮固定 50% 上鱼（据 TackleShop/SimpleFishingRuntime.cs:21-40,414-418,465-472）'
related:
  - 'gf_electric_shell'
  - 'gf_energy_fish'
  - 'gf_copper_eel'
  - 'gf_carbon_fiber_fishing_rod'
notes: '价格按重量 233/公斤，体重 400–800 克；占 2×2 格，类型 MATERIAL；机械鱼不可入缸、不可养殖，也没有加工配方（据 Fishing.Fish.fish.json:588-600; TackleShop.Mod.Items.Fish/FishFactory.cs:20-34）'
---
