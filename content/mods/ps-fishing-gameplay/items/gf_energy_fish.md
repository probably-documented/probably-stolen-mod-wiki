---
item_id: 'gf_energy_fish'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '按重量计价：107 信用点/公斤；体重 1200–1800 克，单条约 128–193 信用点，品级越高报价上浮'
    source: '据 Fishing.Fish.fish.json:603-614'
  - type: 'limit'
    text: '机械鱼：TankAllowed=false，不能入缸暂养；终端档案不显示可繁殖，养殖加价表里也没有它'
    source: '据 TackleShop.Mod.Items.Fish/FishAdmission.cs:11-14; TackleShop/FishingRulesRuntime.cs:10; TackleShop/NativeFishFarmCore.cs:13-38'
  - type: 'limit'
    text: '作为普通材料抓上来，不是养殖鱼实例，没有鱼肉热量与阶段；片鱼、装罐、鱼粉机都不吃它。描述里的「电池材料」在数据里没有对应配方，待补充'
    source: '据 TackleShop.Mod.Items.Fish/FishCreation.cs:15-19; TackleShop.Mod.Items.Fish/FishFactory.cs:20-34; Fishing.Items.powder.json:23-49'
sources:
  - source: '远洋钓鱼（铸星解锁后的双日池）'
    detail: '四件渔具与渔网的鱼池配置里都有能量鱼，基础权重各 10；机械鱼只在铸星情报解锁后补进池子，且只出现在偶数日（parity=0）'
    probability: '单池基础权重 10，实际命中率随同池鱼种与鱼群新闻浮动（据 Fishing.Gameplay.metadata.json:135-138,307-310,487-490,662-665; TackleShop/SimpleFishingRuntime.cs:39,405-420）'
  - source: '随身钓鱼（简易钓鱼特性）'
    detail: '开了简易钓鱼后拾荒每轮 50% 上鱼，成功时从当天池里抽；能量鱼只在双日池出现，失败则走原版拾荒'
    probability: '每轮固定 50% 上鱼（据 TackleShop/SimpleFishingRuntime.cs:465-470,500-540）'
related:
  - 'gf_electric_shell'
  - 'gf_ferrite_granules'
  - 'gf_copper_eel'
  - 'gf_fishery_terminal'
notes: '价格按重量 107/公斤，体重 1200–1800 克；占 2×3 格，类型 MATERIAL；机械鱼不可入缸、不可养殖（据 Fishing.Fish.fish.json:603-614; TackleShop/FishingRulesRuntime.cs:10）'
---
