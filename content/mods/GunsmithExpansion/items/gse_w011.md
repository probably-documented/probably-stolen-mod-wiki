---
item_id: 'gse_w011'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'sell'
    text: '一档枪在店里是低级违禁品：没有 I 级武器许可证时加价 +35%，有证时按 I 级管制品加价 +17%。摆进枪柜或展示柜后，由店里最高的许可证决定招来哪一层买枪的顾客。'
    source: '据 Books/gse_manual_zh.json:81、Books/gse_manual_zh.json:466'
  - type: 'order'
    text: '下层区防身单要可靠性 40，它 42；上层区比赛单要精准度 39、人机工效 20，它 44 与 47，是这一批手枪里人机工效最高的一把。'
    source: '据 Books/gse_manual_zh.json:645'
  - type: 'craft'
    text: '可以测绘后打印：一级空白芯片配放大镜测绘，打印工作量 50，用 2 份 3D 打印耗材，不要模组；装成整枪后成色全新并带「本店自造」。'
    source: '据 Production.cs:84-101、Books/gse_manual_zh.json:327'
  - type: 'mod'
    text: '只开一个枪管槽，配件兼容表里唯一适配的是 gse_a082 手枪消音器；没有导轨，装不了红点镜与战术灯。'
    source: '据 Fittings.cs:620-680、Items.cs:64-81'
sources:
  - source: '林肯军火行'
    detail: '好感度 Lv.0 起上架，要 I 级武器许可证；每天每种 1 把，Lv.0 与 Lv.1 的成色都是良好（据 LincolnGoods.cs:112-129、Books/gse_manual_zh.json:466）。'
  - source: '退休枪匠的枪械箱'
    detail: '拨 4867 订「枪械箱」并指定手枪类；箱里的枪等级等于店里最高的武器许可证，没有故障，普通难度 210 信用点（据 Books/gse_manual_zh.json:416、Books/gse_manual_zh.json:431）。'
    probability: '成色：较差 10%、一般 50%、良好 35%、极佳 5%'
  - source: '顾客卖枪'
    detail: '下层区公民、雇佣兵与上层区公民都可能带一档枪来卖，每人摆出一把，成色与故障随机（据 GunSellers.cs:20-70、GunSellers.cs:100-115）。'
related:
  - 'gse_w003'
  - 'gse_w004'
  - 'gse_w037'
  - 'gse_w046'
notes: '六项属性依次为火力 51、风格 49、可靠性 42、后坐力控制 37、人机工效 47、精准度 44；火力是这一批 10 毫米手枪里最高的（据 Catalog.cs:18、Text.cs:155-160）。'
---
