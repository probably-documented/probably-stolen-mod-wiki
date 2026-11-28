---
item_id: 'gse_w121'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'sell'
    text: '二档枪在店里是中级违禁品：没有 II 级武器许可证时加价 +70%，有证时按 II 级管制品加价 +35%。摆在展示柜或枪柜里，由店里最高的许可证决定招来哪一层买枪的顾客。'
    source: '据 Books/gse_manual_zh.json:87、Books/gse_manual_zh.json:120'
  - type: 'order'
    text: '帮派成员的定制单要二级冲锋枪，火力 78、人机工效 17，它 80 与 17 正好都过线；「同类最佳」按 10 毫米算分合计 361，不到雇佣兵与上层区的 419。'
    source: '据 Books/gse_manual_zh.json:661、Books/gse_manual_zh.json:678'
  - type: 'craft'
    text: '可以测绘后打印：二级空白芯片配便携式 X 射线扫描仪测绘，打印工作量 65，枪占 33 格要 3 个金属锭（纯度不限），并要金属打印模组与计算机数控模组。'
    source: '据 Production.cs:84-101、Books/gse_manual_zh.json:367、Books/gse_manual_zh.json:369'
  - type: 'mod'
    text: '实际没有可开启的配件槽：数据里虽标成长枪槽位，但 Fittings 的槽位表没有收录它，瞄具、前握把与消音器都装不上。'
    source: '据 Fittings.cs:620-1018、Items.cs:64-81'
sources:
  - source: '林肯军火行'
    detail: '好感度 Lv.1 起上架二档枪，要 II 级武器许可证；每天每种 1 把，Lv.1 成色良好（据 LincolnGoods.cs:112-129、Books/gse_manual_zh.json:466）。'
  - source: '顾客卖枪'
    detail: '帮派成员会带二档枪来卖；下层区卖枪顾客里 19.4% 是帮派成员，47 个二档型号每个的机会相同（据 GunSellers.cs:19-31、Books/gse_manual_zh.json:711）。'
    probability: '每个型号 2.1%'
  - source: '退休枪匠的枪械箱'
    detail: '拨 4867 订「枪械箱」并指定冲锋枪类；箱里的枪等级等于店里最高的武器许可证，没有故障，普通难度 470 信用点（据 Books/gse_manual_zh.json:426-440）。'
    probability: '成色：较差 10%、一般 50%、良好 35%、极佳 5%'
related:
  - 'gse_w005'
  - 'gse_w015'
  - 'gse_w026'
  - 'gse_w114'
notes: '六项属性依次为火力 80、风格 82、可靠性 58、后坐力控制 81、人机工效 17、精准度 43；火力、风格与后坐控制都过二档水平，可靠性偏低。用螺丝刀拆解可得 3 个枪械零件（据 Catalog.cs:118、Repair.cs:112-139）。'
---
