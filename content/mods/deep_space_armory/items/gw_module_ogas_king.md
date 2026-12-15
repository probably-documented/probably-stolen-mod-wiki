---
item_id: 'gw_module_ogas_king'
mod: 'deep_space_armory'
usage:
  - type: 'mod'
    text: '装进带模组槽的机器的模组舱：随机给性能、效率、质量三项中的一项 +75，另外两项为 0（随机数 0/1/2 分别对应性能、效率、质量）；类型是 MODULE_TYPE_UNIVERSAL，带效果 MODULE_EFFECT_LEARNING_ALGORITHM（自学习算法）。'
    source: '据 OgasRoyalModules.cs:9-33、Localization/zh.csv:701-703'
  - type: 'order'
    text: '用于第二章隐藏研发单「火控核心研发」：该单要交 2 个电子元件、4 个高精组件，并在前或后柜台放一件带 MODULE_EFFECT_LEARNING_ALGORITHM 效果且已拥有的模组；把国王模组放在柜台上即可通过检查，提交时这件模组会被销毁，同时解锁火控核心（之后正确抓捕改造体才掉落火控核心）。'
    source: '据 JobBoard.cs:541-558、JobBoard.cs:1556-1572、JobBoard.cs:1611-1614、JobBoard.cs:1689-1699、Localization/zh.csv:701-703、Localization/zh.csv:1201'
  - type: 'mod'
    text: '它的 +75 属性加成属于普通模组加成，可以被同舱的 OGAS 主脑复制，也会被相邻的 OGAS 共振按 25% 或 50% 吸收。'
    source: '据 OgasEffects.cs:89-122、OgasEffects.cs:124-151、OgasRoyalModules.cs:24-31'
sources:
  - source: '衔尾蛇到店货架'
    detail: '衔尾蛇到店时摆一次货（同一天只一次），从 5 种 OGAS 模组里随机抽 2 到 3 件放柜台，抽取可重复，国王模组是池中一种；货满时跳过该件（据 ChibiVisitorArrivedPatch.cs:9-27、Suppliers.cs:1628-1666、Suppliers.cs:456-493）。'
related:
  - 'gw_module_ogas_core'
  - 'gw_module_ogas_edge'
  - 'gw_module_ogas_resonance'
  - 'gw_module_ogas_queen'
  - 'gw_fire_control_core'
  - 'gw_machine_cnc'
notes: '价格 360、占 2×3（形状数据 011101 占 4 格）；MODULE，类型 MODULE_TYPE_UNIVERSAL，带 GW_OGAS_KING_TAG；zh.csv 的 gw.module.ogas_king.desc 为空，所以数据里的描述也是空串（据 OgasRoyalModules.cs:9-33、Localization/zh.csv:1658-1659）。'
---
