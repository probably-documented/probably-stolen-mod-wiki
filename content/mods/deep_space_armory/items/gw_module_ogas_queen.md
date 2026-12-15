---
item_id: 'gw_module_ogas_queen'
mod: 'deep_space_armory'
usage:
  - type: 'mod'
    text: '装进带模组槽的机器的模组舱：随机给性能、效率、质量三项中的两项各 +75，剩下一项为 0（随机数 0/1/2 分别让性能、效率、质量成为那项 0）；类型是 MODULE_TYPE_UNIVERSAL。'
    source: '据 OgasRoyalModules.cs:35-55'
  - type: 'mod'
    text: '自带效果 MODULE_EFFECT_DEGRADING：本 mod 只调用 ModuleEffectHelper.AddEffectToModule 加上这个效果 id，没有在源码里注册或改写它的实现，具体表现按本体处理，源码与 zh.csv 均未提供文案，待补充。'
    source: '据 OgasRoyalModules.cs:46-54、Localization/zh.csv:1660-1661'
  - type: 'mod'
    text: '它的 +75 属性加成可被同舱的 OGAS 主脑复制，也会被相邻的 OGAS 共振按 25% 或 50% 吸收。'
    source: '据 OgasEffects.cs:89-122、OgasEffects.cs:124-151、OgasRoyalModules.cs:46-53'
sources:
  - source: '衔尾蛇到店货架'
    detail: '衔尾蛇到店触发 OuroborosStockOnArrival 摆货，从 5 种 OGAS 模组里随机抽 2 到 3 件放到柜台，可重复抽中同一件；王后模组在池中，不能在别处购买或制造（据 ChibiVisitorArrivedPatch.cs:9-27、Suppliers.cs:1628-1666、Suppliers.cs:456-493）。'
related:
  - 'gw_module_ogas_core'
  - 'gw_module_ogas_edge'
  - 'gw_module_ogas_resonance'
  - 'gw_module_ogas_king'
  - 'gw_machine_cnc'
notes: '价格 360、占 2×3（形状数据 110111 占 5 格）；MODULE，类型 MODULE_TYPE_UNIVERSAL，带 GW_OGAS_QUEEN_TAG；zh.csv 的 gw.module.ogas_queen.desc 为空，效果 MODULE_EFFECT_DEGRADING 的数值与文案待补充（据 OgasRoyalModules.cs:35-55、Localization/zh.csv:1660-1661）。'
---
