---
item_id: 'gf_pearl_shell'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '按重量 310 信用点/公斤；体重 400–600 克，单只约 124–186 信用点，品质还会调整报价'
    source: '据 Fishing.Fish.fish.json:663-677'
  - type: 'limit'
    text: '机械鱼 TankAllowed=false，不能入缸暂养或繁殖，也不在养殖加价表里'
    source: '据 TackleShop.Mod.Items.Fish/FishAdmission.cs:11-14; TackleShop/FishingRulesRuntime.cs:10; TackleShop/NativeFishFarmCore.cs:13-38'
  - type: 'limit'
    text: '描述里的摄像头材料在加工台、封装罐头和风干配方里都没有对应条目，数据里也没有它的鱼片、鱼卵或鱼苗，实际用途只有卖钱'
    source: '据 Fishing.Items.station.json（全表无该物品）; TackleShop.assets.fish_processing.json（全表无该物品）; Fishing.Fish.products.json（全表无该鱼）'
sources:
  - source: '铸星海域出海（扇区 2）'
    detail: '铸星情报解锁后出海，机械星球的鱼池按扇区各放两种机械鱼；第 2 区是大眼鱼与珍珠贝壳，渔具配置里珍珠贝壳基础权重 10'
    probability: '同区只有两种机械鱼（据 TackleShop/TidalExpeditionRuntime.cs:4433,14404-14423; Fishing.Gameplay.metadata.json:152-154,504-506）'
  - source: '随身钓鱼（简易钓鱼特性，铸星解锁后）'
    detail: '机械鱼在铸星解锁后才会补进简易池；珍珠贝壳在偶数日池，机械鱼稀有度系数 10，低于铜线鳗 16、高于芯片刺豚 6'
    probability: '先 50% 判定上鱼，再按权重乘稀有度系数抽取（据 TackleShop/SimpleFishingRuntime.cs:21-40,384-401,424-449,465-472）'
related:
  - 'gf_big_eye_fish'
  - 'gf_chip_crab'
  - 'gf_electric_shell'
  - 'gf_carbon_fiber_fishing_rod'
notes: '价格按重量 310/公斤，体重 400–600 克；占 2×2 格，类型 MATERIAL；机械鱼不可入缸、不可养殖，定义没写 MeatCuts，也没有独立鱼片条目（据 Fishing.Fish.fish.json:663-677; TackleShop.Mod.Items.Fish/FishFactory.cs:20-34）'
---
