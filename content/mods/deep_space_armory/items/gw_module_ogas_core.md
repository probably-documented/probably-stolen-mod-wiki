---
item_id: 'gw_module_ogas_core'
mod: 'deep_space_armory'
usage:
  - type: 'mod'
    text: '装进带模组槽的机器的模组舱：三项基础属性都是 0，自带效果 ogas_effect_core（显示名 OGAS 主脑），机器执行动作时触发该效果。'
    source: '据 OgasCoreModule.cs:19-35、OgasEffects.cs:58-66、OgasEffects.cs:124-131'
  - type: 'mod'
    text: '只有放在模组舱正中心格才生效，中心按舱格宽高取 (宽-1)/2 与 (高-1)/2 计算（例如 4×4 舱的中心格是左起第 2 格、上起第 2 格，合法坐标 0 基为 1,1）；生效时扫描舱内其它带 MODULE_TAG 且不是 NODE 的模组，把它们的 BONUS_PERCENTAGE 性能、效率、质量三项抄成自己的临时属性：正值全量照抄，负值则反向给出其绝对值的一半，从而抵掉原模组一半的负面数值。'
    source: '据 OgasCoreModule.cs:37-66、OgasEffects.cs:124-164'
  - type: 'limit'
    text: '离开中心格完全不生效；它自身没有基础属性，也不提供随机效果（三种 OGAS 效果都会被补丁从随机模组效果池里临时移除，只能从对应 OGAS 模组获得）。'
    source: '据 OgasCoreModule.cs:19-35、OgasCoreModule.cs:37-66、OgasEffects.cs:14、OgasRandomEffectFilterPatch.cs:7-58'
sources:
  - source: '衔尾蛇到店货架'
    detail: '衔尾蛇（dsa_ironblood_ouroboros）到店触发 OnArrived 时由 OuroborosStockOnArrival 摆一次货（同一天只摆一次）：先从 5 种 OGAS 模组里随机抽 2 到 3 件放到柜台，抽取可重复，所以主脑模组并非必出；柜台放不下时该件直接跳过并记日志（据 ChibiVisitorArrivedPatch.cs:9-27、Suppliers.cs:1628-1666、Suppliers.cs:456-493、NaturalVisits.cs:61、Suppliers.cs:2672）。'
related:
  - 'gw_module_ogas_edge'
  - 'gw_module_ogas_resonance'
  - 'gw_module_ogas_king'
  - 'gw_module_ogas_queen'
  - 'gw_machine_cnc'
notes: '价格 500、占 1×1；MODULE，类型 MODULE_TYPE_UNIVERSAL，带 GW_OGAS_CORE_TAG 与效果 ogas_effect_core；没有制造配方，只能从衔尾蛇货架获得（据 OgasCoreModule.cs:19-35、OgasEffects.cs:58-66、Suppliers.cs:1651-1656）。'
---
