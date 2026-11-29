---
item_id: 'gf_chip_puffer'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '按重量计价：每公斤 172 信用点；体重 700–1100 克，单条约 120–189 信用点，品质与词条另行修正'
    source: '据 Fishing.Fish.fish.json:633-646'
  - type: 'process'
    text: '整鱼入罐装，基础分 1；适性名单没有它，按默认油浸路线计分。切片时同样回退到罗非鱼模板，给出该模板的鱼肉档位而不是专属鱼片'
    source: '据 TackleShop.Mod.Items.Canning/CanInputReader.cs:84-108; TackleShop/FishCanRecipeRules.cs:56-58; TackleShop.Mod.Items.Fish/FishCuts.cs:39-50'
  - type: 'limit'
    text: '机械鱼：TankAllowed=false，既不进养殖鱼种上限表，也不能产卵繁育；鱼腹里的「芯片核心」只是描述，加工台没有以它为原料的配方'
    source: '据 Fishing.Fish.fish.json:633-646; TackleShop/NativeFishFarmCore.cs:11-35; Fishing.Items.station.json:18-1019'
sources:
  - source: '铸星海域出海（机械鱼池）'
    detail: '买下铸星情报（2000 信用点）后，在铸星海域出航时鱼池只保留 8 种机械鱼；芯片刺豚基础权重 10，与其它机械鱼同权，竿的捕获条数决定一竿能拿几条'
    probability: '同池 8 种机械鱼权重相同（各 10），最终还受鱼饵、节点和海域修正（据 TackleShop/FishingRulesRuntime.cs:47-66; TackleShop/TidalExpeditionRuntime.cs:10598; TackleShop/WillyServiceCatalog.cs:14）'
  - source: '简易拾荒钓鱼（铸星情报解锁后）'
    detail: '铸星情报解锁后机械鱼补进随身拾荒池；芯片刺豚只在双日池（奇偶位 0）出现，50% 上鱼判定通过后才抽鱼种'
    probability: '基础权重 10，机械鱼稀有度系数 6，是三种机械鱼里最低的一档（据 TackleShop/SimpleFishingRuntime.cs:21-40,395-449,465-472）'
related:
  - 'gf_chip_crab'
  - 'gf_copper_eel'
  - 'gf_electric_shell'
  - 'gf_fishing_net'
notes: '价格按重量 172/公斤，体重 700–1100 克；占 2×2 格，类型 MATERIAL；机械鱼不可入缸、不可养殖（据 Fishing.Fish.fish.json:633-646; TackleShop/FishingRulesRuntime.cs:10）'
---
