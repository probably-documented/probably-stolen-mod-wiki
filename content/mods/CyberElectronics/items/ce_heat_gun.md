---
item_id: 'ce_heat_gun'
mod: 'CyberElectronics'
title: ''
usage:
  - type: 'drag-target'
    text: '从仓库拖到工作间工具挂板的第 6 格保存，之后从挂板取用；挂板按固定九格排布，热风机这一格宽 318、高 250，是板面上最宽的工具位。'
    source: '据 CyberElectronics.decompiled.cs:93181-93227'
  - type: 'sell'
    text: '作为工具类物品基础价 50；每次加载会按数据表把当前价值和基础价值重刷回 50，使用过也不会折旧。'
    source: '据 CyberElectronics/CatalogItemFactory.cs:15-16；CyberElectronics/Items.cs:362-399'
sources:
  - source: '待补充'
    detail: '除了 catalog.json 里的物品定义，反编译源码没有发放或上架 ce_heat_gun 的货单、奖励或合成路径，电子产品货架还明确把它排除在外；它只出现在工具挂板九格名单和工具价值刷新表里，获取方式待补充。(据 CyberElectronics.decompiled.cs:76680-76704、93181-93205；CyberElectronics/Items.cs:362-399)'
related:
  - 'ce_multimeter'
  - 'ce_opening_pick'
  - 'ce_soldering_iron'
  - 'ce_suction_cup'
notes: '价格 50，占 3×3，普通品质（据 CyberElectronics.Content.catalog.json:335-345）。当前拆件动作表只用吸盘、撬片、螺丝刀、清洁刷、检测仪和焊接工具，热风机不在其中，拆壳不需要它（据 CyberElectronics.decompiled.cs:69003、69029-69043）。'
---
