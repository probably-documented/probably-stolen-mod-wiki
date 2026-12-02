---
item_id: 'gf_fishing_net'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '出海用：基础上鱼率 60%，成功一次固定抓 3 条鱼，每条各自独立抽取；鱼池与碳纤维鱼竿相同（30 个抽取条目，含黄金鱼、蓝晶鱼两条鱼王，鱼王要剧情第 4 阶段并解锁高级鱼饵才会进池）'
    source: '据 Fishing.Items.equipment.json:65-85; Fishing.Gameplay.metadata.json:567-722; TackleShop/FishingRulesRuntime.cs:26-36,78-85; TackleShop/TidalExpeditionRuntime.cs:22210'
  - type: 'use'
    text: '简易拾荒：选了「简易钓鱼」特性并随身携带时，每轮先按 50% 判定上鱼，成功从当日鱼池抽 3 条，失败放行原版拾荒；单双日池仍照旧筛选（玻璃鱼只在双日池）'
    source: '据 TackleShop/SimpleFishingRuntime.cs:19,395-419,500-575; Fishing.Gameplay.metadata.json:720-722'
  - type: 'limit'
    text: '网面只有 1 个鱼饵槽，只收带 FISHING_BAIT 的鱼饵；同时带多把渔具时按 ScavengeExclusivePriority 取一把，渔网优先级 3，低于碳纤维鱼竿的 4；渔具不消耗耐久，只有鱼饵会掉耐久'
    source: '据 TackleShop/SimpleFishingRuntime.cs:508-566; Fishing.Items.equipment.json:65-85; Fishing.Gameplay.metadata.json:720-722'
sources:
  - source: '威利渔具铺货架（碳纤维解锁后）'
    detail: '完成剧情第 4 阶段并解锁高级鱼饵后，与碳纤维鱼竿一起上架 1 件，价格 2000 信用点；终端威利商店的「渔具用品」分类同样能订到（据 TackleShop/SimpleFishingRuntime.cs:474-490; TackleShop/StoryRuntime.cs:129-139; TackleShop/Runtime.cs:98-129）'
  - source: '出海港口装备库'
    detail: '同一解锁条件后在港口装备单里出现，2000 信用点，买下即永久加入出海装备库，每次出航前选择携带（据 TackleShop/TidalExpeditionRuntime.cs:22210; TackleShop/ExpeditionEquipmentRuntime.cs:337）'
related:
  - 'gf_carbon_fiber_fishing_rod'
  - 'gf_double_hook_fishing_rod'
  - 'gf_makeshift_fishing_rod'
  - 'gf_glass_bait'
notes: '价格 2000，占 2×2 格，类型 TOOL，带 bait_slot 挂接；每次成功捕获 3 条，简易拾荒与出海都是 3 条；优先级 3（碳纤维 4）（据 Fishing.Items.equipment.json:65-85; Fishing.Gameplay.metadata.json:720-722; TackleShop/SimpleFishingRuntime.cs:15,508-566）'
---
