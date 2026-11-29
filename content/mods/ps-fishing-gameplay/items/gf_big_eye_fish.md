---
item_id: 'gf_big_eye_fish'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '按重量计价：188 信用点/公斤；体重 600–1000 克，单条约 113–188 信用点，品质另有加成'
    source: '据 Fishing.Fish.fish.json:558-571'
  - type: 'process'
    text: '整鱼可以进罐装或腌制配方；鱼种没有专门特例，罐装时默认适合油浸（FishCanRecipeRules 的 default 返回 oil）'
    source: '据 TackleShop/FishCanRecipeRules.cs:5-59; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-108; Fishing.Items.can-species.json:46-67'
  - type: 'limit'
    text: '机械鱼：TankAllowed=false，也不在养殖系统的鱼种上限表里，不能入缸暂养或繁育'
    source: '据 Fishing.Fish.fish.json:558-571; TackleShop/NativeFishFarmCore.cs:11-35; TackleShop/FishingRulesRuntime.cs:10'
sources:
  - source: '远洋钓鱼（单日池，需解锁铸星）'
    detail: '简易鱼竿、双重钩鱼竿、碳纤维鱼竿、渔网的鱼池配置里都有大眼鱼；它是机械鱼，只有解锁铸星后才会被补进池子，并且只出现在单日池（奇偶位 1）'
    probability: '单池基础权重 10，实际命中率还受同池其它鱼与鱼群新闻调整（据 TackleShop/SimpleFishingRuntime.cs:32-40,390-420; Fishing.Gameplay.metadata.json 各鱼竿 ScavengeTargets）'
  - source: '随身钓鱼（简易钓鱼特性）'
    detail: '选了「简易钓鱼」特性的存档，拾荒时每轮固定 50% 上鱼，成功时从当天同池鱼种里抽；失败则执行原版拾荒行为（据 TackleShop/SimpleFishingRuntime.cs:53-56,469）'
related:
  - 'gf_electric_shell'
  - 'gf_kelp_cable'
  - 'gf_carbon_fiber_fishing_rod'
  - 'gf_fish_can_small'
notes: '价格按重量 188/公斤，体重 600–1000 克；占 2×2 格，类型 MATERIAL；机械鱼不可入缸、不可养殖（据 Fishing.Fish.fish.json:558-571; TackleShop/FishingRulesRuntime.cs:10）'
---
