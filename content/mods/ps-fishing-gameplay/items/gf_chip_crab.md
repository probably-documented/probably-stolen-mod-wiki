---
item_id: 'gf_chip_crab'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '按重量计价：每公斤 214 信用点；体重 500–900 克，单条约 107–193 信用点，品质与词条还会调整成交价'
    source: '据 Fishing.Fish.fish.json:648-661'
  - type: 'process'
    text: '整鱼可以装罐：罐装接受整鱼原料，基础分 1；鱼种不在盐渍/辣味名单里，按默认油浸适性计分。也可以切片，因定义没写 MeatCuts，会回退到罗非鱼模板的鱼肉档位'
    source: '据 TackleShop.Mod.Items.Canning/CanInputReader.cs:84-108; TackleShop/FishCanRecipeRules.cs:22-59; TackleShop.Mod.Items.Fish/FishCuts.cs:30-70'
  - type: 'limit'
    text: '机械鱼：TankAllowed=false，不能入缸暂养或繁育；描述里的芯片材料在加工台与风干配方里都没有对应条目，实际用途只有卖钱、罐装和切肉'
    source: '据 Fishing.Fish.fish.json:648-661; TackleShop/FishingRulesRuntime.cs:10; Fishing.Items.station.json:18-1019; TackleShop.assets.fish_processing.json:24-203'
sources:
  - source: '铸星海域出海（机械鱼池）'
    detail: '在威利处花 2000 信用点买下铸星情报后，铸星海域（UsesElectricity）出航时所有渔具的鱼池都只保留 8 种机械鱼，芯片螃蟹是其中之一，基础权重 10；一竿抓 1/2/3 条取决于所选渔具'
    probability: '同池 8 种机械鱼权重相同（各 10），实际命中再受鱼饵、海域与节点修正影响（据 TackleShop/FishingRulesRuntime.cs:47-66; TackleShop/TidalExpeditionRuntime.cs:10598; TackleShop/WillyServiceCatalog.cs:14）'
  - source: '简易拾荒钓鱼（铸星情报解锁后）'
    detail: '解锁铸星情报后机械鱼才会被补进简易拾荒池；芯片螃蟹只在单日池（奇偶位 1）出现，先按 50% 判定上鱼，再按当日鱼种权重抽取'
    probability: '基础权重 10，机械鱼稀有度系数 8；同池机械鱼里低于铜线鳗 16、高于芯片刺豚 6（据 TackleShop/SimpleFishingRuntime.cs:21-40,395-449,465-472）'
related:
  - 'gf_chip_puffer'
  - 'gf_copper_eel'
  - 'gf_big_eye_fish'
  - 'gf_carbon_fiber_fishing_rod'
notes: '价格按重量 214/公斤，体重 500–900 克；占 2×2 格，类型 MATERIAL；机械鱼不可入缸、不可养殖（据 Fishing.Fish.fish.json:648-661; TackleShop/FishingRulesRuntime.cs:10）'
---
