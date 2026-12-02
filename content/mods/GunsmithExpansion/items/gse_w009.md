---
item_id: 'gse_w009'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'sell'
    text: '二档枪在店里是中级违禁品：没有 II 级武器许可证时加价 +70%，有证时按 II 级管制品加价 +35%。摆进枪柜或展示柜后，由店里最高的许可证决定招来哪一层买枪的顾客。'
    source: '据 Books/gse_manual_zh.json:81、Books/gse_manual_zh.json:466'
  - type: 'order'
    text: '雇佣兵看仓库的定制单要二级霰弹枪，火力 79、可靠性 64，它 81 与 73 都过线；治安部合同要可靠性 92，它只有 73。'
    source: '据 Books/gse_manual_zh.json:645、Books/gse_manual_zh.json:607'
  - type: 'craft'
    text: '可以测绘后打印：二级空白芯片配便携式 X 射线扫描仪测绘，打印工作量 65，用 3 个金属锭（枪占 26 格，属 25 格以上一档），要金属打印模组与计算机数控模组。'
    source: '据 Production.cs:84-101、Books/gse_manual_zh.json:327'
  - type: 'disassemble'
    text: '用螺丝刀拆解，按价值 20%（106 信用点）折成枪械零件，得到 4 个；这把枪在配件兼容表里没有任何适配配件，只能裸枪卖或拆。'
    source: '据 Repair.cs:112-139、Fittings.cs:620-1018'
sources:
  - source: '林肯军火行'
    detail: '好感度 Lv.1 起上架二档枪，要 II 级武器许可证；每天每种 1 把，Lv.1 成色良好（据 LincolnGoods.cs:112-129、Books/gse_manual_zh.json:466）。'
  - source: '退休枪匠的枪械箱'
    detail: '拨 4867 订「枪械箱」并指定霰弹枪类；箱里的枪等级等于店里最高的武器许可证，没有故障，普通难度 470 信用点（据 Books/gse_manual_zh.json:416、Books/gse_manual_zh.json:431）。'
    probability: '成色：较差 10%、一般 50%、良好 35%、极佳 5%'
  - source: '顾客卖枪'
    detail: '上层区公民在一档与二档里挑一把带来；下层区顾客里 19.4% 是帮派成员，会带二档枪来卖（据 GunSellers.cs:19、GunSellers.cs:36-40）。'
    probability: '下层区来客是帮派成员 19.4%'
related:
  - 'gse_w008'
  - 'gse_w010'
  - 'gse_w014'
  - 'gse_w044'
notes: '六项属性依次为火力 81、风格 90、可靠性 73、后坐力控制 82、人机工效 16、精准度 43；风格 90 在有实物配件的四把 12 号里仅次于 gse_w010 的 91（据 Catalog.cs:16、Text.cs:155-160）。'
---
