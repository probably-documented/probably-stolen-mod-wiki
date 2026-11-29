---
item_id: 'gf_carbon_fiber_fishing_rod'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '出海远征用的高级鱼竿：基础上鱼率 60%，一竿按配置的捕获数抓 2 条鱼；鱼池比简易竿、双钩竿多出黄金鱼与蓝晶鱼两条鱼王（权重各 1），但鱼王要剧情第 4 阶段并解锁高级鱼饵后才会进池'
    source: '据 TackleShop/FishingRulesRuntime.cs:26-36,78-85; Fishing.Gameplay.metadata.json:387-565; TackleShop/FishingCastController.cs:56'
  - type: 'use'
    text: '选了「简易钓鱼」特性的存档随身携带时，拾荒每轮先按 50% 判定上鱼，成功从当日鱼池抽 2 条，失败则放行原版拾荒；同时带多把渔具时按 ScavengeExclusivePriority 取一把，碳纤维的优先级 4 最高'
    source: '据 TackleShop/SimpleFishingRuntime.cs:395-419,465-472,508-566; Fishing.Gameplay.metadata.json:544-547'
  - type: 'limit'
    text: '竿身只有 1×1 的鱼饵槽，只收带 FISHING_BAIT 标签的鱼饵；简易拾荒里鱼饵只改写鱼种权重，不会把那 50% 变成出海的上鱼率'
    source: '据 TackleShop/SimpleFishingRuntime.cs:322-357,529-537'
sources:
  - source: '夜间渔具铺（威利）货架'
    detail: '存档选了「简易钓鱼」特性，并完成威利鱼类研究（剧情第 4 阶段 + 高级鱼饵解锁）后上架 1 件，价格 1000 信用点；条件未达时不出现（据 TackleShop/SimpleFishingRuntime.cs:474-490; TackleShop/Runtime.cs:98-129; TackleShop/StoryRuntime.cs:129-139）'
  - source: '出海港口装备库'
    detail: '同一解锁条件后出现在港口装备单里，1000 信用点，买下即永久加入出海装备库，每次出航前选择携带；渔网与它同时解锁（据 TackleShop/TidalExpeditionRuntime.cs:22199-22211; TackleShop/ExpeditionEquipmentRuntime.cs:835-855）'
related:
  - 'gf_double_hook_fishing_rod'
  - 'gf_fishing_net'
  - 'gf_makeshift_fishing_rod'
  - 'gf_golden_fish'
  - 'gf_blue_crystal_fish'
notes: '价格 1000，占 1×6 格，类型 TOOL；鱼饵槽 1×1；四把渔具都不消耗鱼竿耐久，只有鱼饵耐久（据 Fishing.Items.equipment.json:45-64; TackleShop/SimpleFishingRuntime.cs:322-357）。基础捕获数按 2 条计：配置 ScavengeExclusiveMin/Max 都是 2，出海面板也写「一次可获得两条鱼」（据 Fishing.Gameplay.metadata.json:545-546; TackleShop/TidalExpeditionRuntime.cs:22206）'
---
