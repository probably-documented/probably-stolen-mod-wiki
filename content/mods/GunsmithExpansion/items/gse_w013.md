---
item_id: 'gse_w013'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'sell'
    text: '二档枪在店里是中级违禁品：没有 II 级武器许可证时加价 +70%，有证时按 II 级管制品加价 +35%。摆进枪柜或展示柜后，由店里最高的许可证决定招来哪一层买枪的顾客。'
    source: '据 Books/gse_manual_zh.json:81、Books/gse_manual_zh.json:466'
  - type: 'order'
    text: '卡宾不在定制单的类别表里，能接的是按口径派生的「同类最佳」：10 毫米合计 393，过了下层区顾客的 309，不到雇佣兵的 419。'
    source: '据 Books/gse_manual_zh.json:667'
  - type: 'craft'
    text: '可以测绘后打印：二级空白芯片配便携式 X 射线扫描仪测绘，打印工作量 65，用 3 个金属锭（枪占 30 格，属 25 格以上一档），要金属打印模组与计算机数控模组。'
    source: '据 Production.cs:84-101、Books/gse_manual_zh.json:327'
  - type: 'mod'
    text: '开导轨、枪管、下挂三个槽，共 24 件配件可装，包括 gse_a082 手枪消音器、gse_a045 武器战术灯与 gse_a056 折叠后备照门。'
    source: '据 Fittings.cs:620-1018、Items.cs:64-81'
sources:
  - source: '林肯军火行'
    detail: '好感度 Lv.1 起上架二档枪，要 II 级武器许可证；每天每种 1 把，Lv.1 成色良好（据 LincolnGoods.cs:112-129、Books/gse_manual_zh.json:466）。'
  - source: '退休枪匠的枪械箱'
    detail: '拨 4867 订「枪械箱」并指定手枪口径卡宾类；箱里的枪等级等于店里最高的武器许可证，没有故障，普通难度 440 信用点，轻松 383、困难 497、赤字连连 555（据 Books/gse_manual_zh.json:416、Books/gse_manual_zh.json:431）。'
    probability: '成色：较差 10%、一般 50%、良好 35%、极佳 5%'
  - source: '顾客卖枪'
    detail: '上层区公民在一档与二档里挑一把带来；下层区顾客里 19.4% 是帮派成员，会带二档枪来卖（据 GunSellers.cs:19、GunSellers.cs:36-40）。'
    probability: '下层区来客是帮派成员 19.4%'
related:
  - 'gse_w025'
  - 'gse_w038'
  - 'gse_w081'
  - 'gse_w104'
notes: '六项属性依次为火力 73、风格 82、可靠性 62、后坐力控制 100、人机工效 18、精准度 58；后坐力控制 100，在这一批里与「禁酒令」并列最高，可靠性只有 62（据 Catalog.cs:20、Text.cs:155-160）。用螺丝刀拆解可得 4 个枪械零件（据 Repair.cs:112-139）。'
---
