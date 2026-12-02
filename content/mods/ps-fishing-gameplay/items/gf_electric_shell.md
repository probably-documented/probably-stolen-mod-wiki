---
item_id: 'gf_electric_shell'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '按重量计价：150 信用点/公斤；体重 800–1200 克，单条约 120–180 信用点，品级与鱼群新闻还会再调整实际报价'
    source: '据 Fishing.Fish.fish.json:573-584'
  - type: 'limit'
    text: '机械鱼：TankAllowed=false，拖进养殖池会被拒绝，终端档案里也不列繁殖；不在 NativeFishFarmCore 的养殖加价表里'
    source: '据 TackleShop.Mod.Items.Fish/FishAdmission.cs:11-14; TackleShop/FishingRulesRuntime.cs:10; TackleShop/NativeFishFarmCore.cs:13-38'
  - type: 'limit'
    text: '钓上来是普通材料而不是养殖鱼实例，没有阶段、性别与鱼肉热量，片鱼、装罐、磨粉都不吃它；描述里说的「充电小板材料」在数据与加工台配方里没有对应配方，待补充'
    source: '据 TackleShop.Mod.Items.Fish/FishCreation.cs:15-19; TackleShop.Mod.Items.Fish/FishFactory.cs:20-34; Fishing.Items.station.json（全表无该物品）'
sources:
  - source: '远洋钓鱼（铸星解锁后的单日池）'
    detail: '简易鱼竿、双重钩鱼竿、碳纤维鱼竿和渔网的鱼池配置里都列了电贝，基础权重各 10；机械鱼要等铸星情报解锁后才补进池子，而且只出现在奇数日（parity=1）'
    probability: '单池基础权重 10，实际命中率还受同池其它鱼、鱼饵与鱼群新闻调整（据 Fishing.Gameplay.metadata.json:127-130,299-302,479-482,654-657; TackleShop/SimpleFishingRuntime.cs:32-40,405-420）'
  - source: '随身钓鱼（简易钓鱼特性）'
    detail: '选了「简易钓鱼」特性的存档，拾荒时每轮固定 50% 上鱼，成功时从当天可用池里抽；电贝同样受奇数日限制，失败则执行原版拾荒'
    probability: '每轮 50% 上鱼，上鱼后再按池内权重抽鱼种（据 TackleShop/SimpleFishingRuntime.cs:465-470,500-540）'
related:
  - 'gf_energy_fish'
  - 'gf_kelp_cable'
  - 'gf_copper_eel'
  - 'gf_carbon_fiber_fishing_rod'
notes: '价格按重量 150/公斤，体重 800–1200 克；占 3×2 格，类型 MATERIAL；机械鱼不可入缸、不可养殖，也没有加工配方（据 Fishing.Fish.fish.json:573-584; TackleShop.Mod.Items.Fish/FishFactory.cs:20-34）'
---
