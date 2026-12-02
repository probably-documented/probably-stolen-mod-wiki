---
item_id: 'gf_copper_eel'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '按重量计价：每公斤 175 信用点；体重 600–1000 克，单条约 105–175 信用点'
    source: '据 Fishing.Fish.fish.json:618-631'
  - type: 'process'
    text: '整鱼可装罐，基础分 1；鱼种不在盐渍/辣味名单里，按默认油浸适性计分。切片走鳗鱼模板（NativeTemplate=Eel），得到鳗鱼模板的鱼肉档位'
    source: '据 TackleShop.Mod.Items.Canning/CanInputReader.cs:84-108; TackleShop/FishCanRecipeRules.cs:56-58; Fishing.Fish.fish.json:618-631; TackleShop.Mod.Items.Fish/FishCuts.cs:39-50'
  - type: 'limit'
    text: '机械鱼：TankAllowed=false，不能入缸或繁育；盘绕的铜线只是描述，加工台里没有把铜线鳗当排线材料的配方'
    source: '据 Fishing.Fish.fish.json:618-631; TackleShop/FishingRulesRuntime.cs:10; Fishing.Items.station.json:18-1019'
sources:
  - source: '铸星海域出海（机械鱼池）'
    detail: '铸星情报（威利处 2000 信用点）解锁后，铸星海域出航的鱼池只保留 8 种机械鱼；铜线鳗基础权重 10，一竿捕获数由所选渔具的 Min/Max 决定'
    probability: '同池 8 种机械鱼权重相同（各 10），鱼饵、节点、海域修正另算（据 TackleShop/FishingRulesRuntime.cs:47-66; TackleShop/TidalExpeditionRuntime.cs:10598; TackleShop/WillyServiceCatalog.cs:14）'
  - source: '简易拾荒钓鱼（铸星情报解锁后）'
    detail: '机械鱼在铸星情报解锁后补进随身拾荒池；铜线鳗属双日池（奇偶位 0），50% 上鱼判定成功后才按权重抽到具体鱼种'
    probability: '基础权重 10，机械鱼稀有度系数 16，是三种机械鱼里最高的一档（据 TackleShop/SimpleFishingRuntime.cs:21-40,395-449,465-472）'
related:
  - 'gf_chip_crab'
  - 'gf_chip_puffer'
  - 'gf_kelp_cable'
  - 'gf_carbon_fiber_fishing_rod'
notes: '价格按重量 175/公斤，体重 600–1000 克；占 2×2 格，类型 MATERIAL；机械鱼不可入缸、不可养殖（据 Fishing.Fish.fish.json:618-631; TackleShop/FishingRulesRuntime.cs:10）'
---
