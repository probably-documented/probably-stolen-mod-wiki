---
item_id: 'gf_double_hook_fishing_rod'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '出海远征：成功一竿基础抓 2 条鱼，鱼池与简易竿相同，不含黄金鱼、蓝晶鱼；基础上鱼率 60%，之后再加鱼饵、海域与节点修正'
    source: '据 TackleShop/FishingRulesRuntime.cs:26-36,78-85; Fishing.Gameplay.metadata.json:215-385; TackleShop/FishingCastController.cs:56'
  - type: 'use'
    text: '选了「简易钓鱼」特性时随身携带，拾荒每轮 50% 判定，成功抽 2 条；携带多把渔具时优先级 1，只在没有碳纤维竿和渔网时被选中'
    source: '据 TackleShop/SimpleFishingRuntime.cs:465-472,508-511,541-566; Fishing.Gameplay.metadata.json:365-367'
  - type: 'limit'
    text: '竿身的 1×1 鱼饵槽只收 FISHING_BAIT；鱼池不会刷出鱼王，黄金鱼和蓝晶鱼只在碳纤维竿、渔网的池子里'
    source: '据 TackleShop/SimpleFishingRuntime.cs:322-357; Fishing.Gameplay.metadata.json:250-363'
sources:
  - source: '夜间渔具铺（威利）货架'
    detail: '存档选了「简易钓鱼」特性时固定上架 1 件，价格 500 信用点；与简易竿同时出现在货架上（据 TackleShop/SimpleFishingRuntime.cs:474-490; TackleShop/Runtime.cs:98-129）'
  - source: '出海港口装备库'
    detail: '没有剧情门槛，港口装备单 500 信用点，买下永久加入出海装备库，每次出航前选择携带（据 TackleShop/TidalExpeditionRuntime.cs:22199-22203; TackleShop/ExpeditionEquipmentRuntime.cs:835-855）'
related:
  - 'gf_makeshift_fishing_rod'
  - 'gf_carbon_fiber_fishing_rod'
  - 'gf_fishing_net'
  - 'gf_sardine'
notes: '价格 500，占 1×5 格，类型 TOOL；鱼饵槽 1×1；一次基础 2 条，竿本身没有耐久消耗（据 Fishing.Items.equipment.json:24-43; Fishing.Gameplay.metadata.json:365-367; TackleShop/SimpleFishingRuntime.cs:322-357）'
---
