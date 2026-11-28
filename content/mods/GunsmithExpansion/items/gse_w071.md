---
item_id: 'gse_w071'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'sell'
    text: '三档枪在店里是高级违禁品：没有 III 级武器许可证时加价 +100%，有证时按 III 级管制品加价 +50%。摆进展示柜或枪柜后，由店里最高的许可证决定招来哪一层买枪的顾客。'
    source: '据 Books/gse_manual_zh.json:87、Books/gse_manual_zh.json:106'
  - type: 'order'
    text: '特级佣兵与特警的三档单都要可靠性至少 66，它 68 能接；后坐力控制 93 也过特级佣兵的 45。治安部合同要可靠性 90、革命军合同要火力 125，都够不上；中间威力口径的「同类最佳」要 441，它 406 也不够。'
    source: '据 Books/gse_manual_zh.json:611、Books/gse_manual_zh.json:665、Books/gse_manual_zh.json:678、Catalog.cs:70'
  - type: 'mod'
    text: '它一个配件槽都没有：《枪械目录》第 3 章这一行的「能装的配件」写「无」，只有三个空特殊槽，装不了任何东西。人机工效只有 10，靠配件也补不了，接单前要先看顾客要求留的余量。'
    source: '据 Fittings.cs:620-1018、Books/gse_catalog_zh.json 第 3 章、Catalog.cs:70'
  - type: 'craft'
    text: '可以测绘后打印：三级空白芯片配便携式 X 射线扫描仪测绘，工作量 80，枪占 36 格用 4 个高纯度以上金属锭，要金属打印模组、计算机数控模组与一个质量模组；机匣打出后拖一份枪械零件装成整枪。'
    source: '据 Books/gse_manual_zh.json:331-334、Books/gse_manual_zh.json:368、Books/gse_manual_zh.json:371-375、Books/gse_manual_zh.json:385'
sources:
  - source: '林肯军火行'
    detail: '好感度 Lv.2 起上架三档枪，要 III 级武器许可证；每天每种 1 把，价格为价值的 100%、115%、130% 或 145%（按难度），成色极佳再 +12%、全新 +25%（据 LincolnGoods.cs:112-129、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:479、Books/gse_manual_zh.json:487-488）。'
  - source: '退休枪匠的枪械箱'
    detail: '拨 4867 订「枪械箱」并指定中间威力步枪类，要 III 级武器许可证；箱里的枪等级等于店里最高的许可证，没有故障，普通难度 790 信用点（据 Books/gse_manual_zh.json:413、Books/gse_manual_zh.json:426-428、Books/gse_manual_zh.json:439）。'
    probability: '成色：较差 10%、一般 50%、良好 35%、极佳 5%'
  - source: '顾客卖枪'
    detail: 'III 级许可证摆在展示柜里时，来卖枪的雇佣兵里 9.4% 是特级佣兵、9.4% 是特警，只带三档枪，特警另要治安部声望至少 30（据 GunSellers.cs:19、GunSellers.cs:41-48、Books/gse_manual_zh.json:711）。'
    probability: '每个型号：特级佣兵或特警约 2.4%'
related:
  - 'gse_w070'
  - 'gse_w075'
  - 'gse_w080'
  - 'gse_w040'
notes: '六项属性依次为火力 86、风格 87、可靠性 68、后坐力控制 93、人机工效 10、精准度 62；可修复度 45，枪械零件翻新第一次 45%，失败一次加 45%。它属于 frontier 厂牌，不进 Meridian Co 的制式目录。用螺丝刀拆解可得 6 个枪械零件（据 Catalog.cs:70、ModOrders.cs:19、Books/gse_manual_zh.json:235、Repair.cs:111-139）。'
---
