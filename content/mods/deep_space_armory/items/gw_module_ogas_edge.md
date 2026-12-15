---
item_id: 'gw_module_ogas_edge'
mod: 'deep_space_armory'
usage:
  - type: 'mod'
    text: '装进带模组槽的机器的模组舱：三项基础属性随机两项 +20、一项 -10（随机数 0/1/2 分别让性能/效率/质量吃 -10，其余两项 +20），自带效果 ogas_effect_edge（显示名 OGAS 边缘）。'
    source: '据 OgasEdgeModule.cs:9-36、OgasEffects.cs:64'
  - type: 'mod'
    text: '只要它占用的格子同时贴住模组舱左、上、右、下四条边中的任意两条以上，效果就调用 ModifyTempStatFromBaseByPercentage 把自身属性按基数上调 100%，也就是自身属性翻倍；没贴到两条边则不触发。'
    source: '据 OgasEdgeModule.cs:39-83、OgasEffects.cs:166-180、OgasEffects.cs:198-225'
  - type: 'limit'
    text: '形状数据 1101 是 2×2 里缺一角的 3 格，不是满 2×2；随机生成的模组不会抽到 ogas_effect_edge 这个效果。'
    source: '据 OgasEdgeModule.cs:9-22、OgasRandomEffectFilterPatch.cs:7-58'
sources:
  - source: '衔尾蛇到店货架'
    detail: '衔尾蛇到店时由 OuroborosStockOnArrival 摆一次货（同一天一次）：从 5 种 OGAS 模组里随机抽 2 到 3 件放到柜台，边缘模组在抽取池里且可被重复抽中；柜台满时该件跳过（据 ChibiVisitorArrivedPatch.cs:9-27、Suppliers.cs:1628-1666、Suppliers.cs:456-493）。'
related:
  - 'gw_module_ogas_core'
  - 'gw_module_ogas_resonance'
  - 'gw_module_ogas_king'
  - 'gw_module_ogas_queen'
  - 'gw_machine_cnc'
notes: '价格 210、占 2×2（形状 1101 只占 3 格）；MODULE，类型 MODULE_TYPE_UNIVERSAL，带 GW_OGAS_EDGE_TAG 与效果 ogas_effect_edge；描述里的属性翻倍在源码中是对自身临时属性按基数 +100%（据 OgasEdgeModule.cs:9-36、OgasEffects.cs:166-180）。'
---
