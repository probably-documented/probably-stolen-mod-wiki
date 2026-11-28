---
item_id: 'gse_w076'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'sell'
    text: '一档枪在店里是低级违禁品：没有 I 级武器许可证时加价 +35%，有证时按 I 级管制品加价 +17%。摆进展示柜或枪柜后，由店里最高的许可证决定招来哪一层买枪的顾客。'
    source: '据 Books/gse_manual_zh.json:87、Books/gse_manual_zh.json:106'
  - type: 'order'
    text: '下层区公民的防身单要可靠性至少 40，它 53 能接；上层区公民的比赛单要精准度 39、人机工效 20，它 52 与 41 也都过线。.22 口径的「同类最佳」要总分 336，它合计 296，够不上。'
    source: '据 Books/gse_manual_zh.json:661、Books/gse_manual_zh.json:678、Catalog.cs:74'
  - type: 'mod'
    text: '开导轨、枪管、下挂三个槽与两个特殊槽；长握把与透明弹匣的原厂人机工效 41、精准度 52，适合用导轨镜和枪口把比赛单的余量拉大。'
    source: '据 Fittings.cs:620-1018、Books/gse_catalog_zh.json 第 3 章、Catalog.cs:74'
  - type: 'craft'
    text: '可以测绘后打印：一级空白芯片配放大镜测绘，工作量 50，枪占 15 格用 3 份 3D 打印耗材，不要模组；机匣打出后拖一份枪械零件装成整枪，成色全新。'
    source: '据 Books/gse_manual_zh.json:331-334、Books/gse_manual_zh.json:366、Books/gse_manual_zh.json:371-375、Books/gse_manual_zh.json:385'
sources:
  - source: '林肯军火行'
    detail: '好感度 Lv.0 起上架一档枪，不要许可证；每天每种 1 把，价格为价值的 100%、115%、130% 或 145%（按难度），成色极佳再 +12%、全新 +25%（据 LincolnGoods.cs:112-129、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:479、Books/gse_manual_zh.json:487-488）。'
  - source: '退休枪匠的枪械箱'
    detail: '拨 4867 订「枪械箱」并指定手枪类，要店里有 I 级或更高的武器许可证；箱里的枪等级等于店里最高的许可证，普通难度 210 信用点（据 Books/gse_manual_zh.json:413、Books/gse_manual_zh.json:426-428、Books/gse_manual_zh.json:439）。'
    probability: '成色：较差 10%、一般 50%、良好 35%、极佳 5%'
  - source: '顾客卖枪'
    detail: '下层区公民与雇佣兵都只带一档枪，上层区公民在一档与二档里挑；每人摆一把，有时另带弹匣、配件与弹药（据 GunSellers.cs:30-48、Books/gse_manual_zh.json:711）。'
    probability: '每个型号：下层区公民 2.6%、雇佣兵 2.6%、上层区公民 1.2%'
related:
  - 'gse_w068'
  - 'gse_w077'
  - 'gse_w023'
  - 'gse_w095'
  - 'gse_w102'
notes: '六项属性依次为火力 35、风格 50、可靠性 53、后坐力控制 65、人机工效 41、精准度 52；可修复度 70，枪械零件翻新第一次 70%，失败一次即到 100%。它属于 frontier 厂牌，不进 Meridian Co 的制式目录。用螺丝刀拆解可得 1 个枪械零件（据 Catalog.cs:74、ModOrders.cs:19、Books/gse_manual_zh.json:235、Repair.cs:111-139）。'
---
