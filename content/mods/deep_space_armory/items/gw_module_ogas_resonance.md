---
item_id: 'gw_module_ogas_resonance'
mod: 'deep_space_armory'
usage:
  - type: 'mod'
    text: '装进带模组槽的机器的模组舱：三项基础属性都是 0，形状数据 11 表示 1 列 2 行的竖条两格，自带效果 ogas_effect_resonance（显示名 OGAS 共振）。'
    source: '据 OgasResonanceModule.cs:10-34、OgasEffects.cs:65'
  - type: 'mod'
    text: '机器执行动作时查找相邻物品：相邻总数达到 3 个以上取 50%，否则取 25%；对每个带 MODULE_TAG 的相邻模组，把它的 BONUS_PERCENTAGE 性能、效率、质量按这个比例折算进共振模组自己的临时属性；没有任何相邻物则跳过。'
    source: '据 OgasEffects.cs:89-122'
  - type: 'limit'
    text: '比例阈值按 FindAdjacentType 返回的相邻物总数判定（没有先过滤是否模组），实际折算只算带 MODULE_TAG 的项；不贴邻就不生效，随机生成的模组也不会抽到 ogas_effect_resonance。'
    source: '据 OgasEffects.cs:98-116、OgasRandomEffectFilterPatch.cs:7-58'
sources:
  - source: '衔尾蛇到店货架'
    detail: '衔尾蛇到店触发摆货回调，从 5 种 OGAS 模组里随机抽 2 到 3 件放到柜台，抽取可重复；共振模组是其中一种，同一天只摆一次货，放不下就跳过（据 ChibiVisitorArrivedPatch.cs:9-27、Suppliers.cs:1628-1666、Suppliers.cs:456-493、NaturalVisits.cs:61）。'
related:
  - 'gw_module_ogas_core'
  - 'gw_module_ogas_edge'
  - 'gw_module_ogas_king'
  - 'gw_module_ogas_queen'
  - 'gw_machine_cnc'
notes: '价格 180、占 1×2；MODULE，类型 MODULE_TYPE_UNIVERSAL，带 GW_OGAS_RESONANCE_TAG 与效果 ogas_effect_resonance；没有制造配方，源码另有按 TEMP_PERCENTAGE 累加的 Accumulate 辅助方法但实际生效的是注册进 ModuleEffectHelper 的 OgasEffects.OnResonance（据 OgasResonanceModule.cs:10-34、OgasEffects.cs:58-66、OgasEffects.cs:89-122）。'
---
