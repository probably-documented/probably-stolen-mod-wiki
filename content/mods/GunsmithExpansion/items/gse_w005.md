---
item_id: 'gse_w005'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'sell'
    text: '二档枪在店里是中级违禁品：没有 II 级武器许可证时加价 +70%，有证时按 II 级管制品加价 +35%。摆进枪柜或展示柜后，由店里最高的许可证决定招来哪一层买枪的顾客。'
    source: '据 Books/gse_manual_zh.json:81、Books/gse_manual_zh.json:466'
  - type: 'order'
    text: '帮派成员的定制单要二级管制的冲锋枪，火力 78、人机工效 17，它 79 与 35 都过线；「同类最佳」按 .45 口径算分合计 415，正好压到雇佣兵要求的 415。'
    source: '据 Books/gse_manual_zh.json:645、Books/gse_manual_zh.json:667'
  - type: 'craft'
    text: '可以测绘后打印：二级空白芯片配便携式 X 射线扫描仪测绘，打印工作量 65，用 3 个金属锭（枪占 36 格，属 25 格以上一档），要金属打印模组与计算机数控模组。'
    source: '据 Production.cs:84-101、Books/gse_manual_zh.json:327'
  - type: 'disassemble'
    text: '用螺丝刀拆解，按价值 20%（120 信用点）折成枪械零件，每件 25 信用点，得到 4 个枪械零件；拆解前会先卸掉弹匣。'
    source: '据 Repair.cs:112-139'
sources:
  - source: '林肯军火行'
    detail: '好感度 Lv.1 起上架二档枪，要 II 级武器许可证；每天每种 1 把，Lv.1 成色良好（据 LincolnGoods.cs:112-129、Books/gse_manual_zh.json:466）。'
  - source: '退休枪匠的枪械箱'
    detail: '拨 4867 订「枪械箱」并指定冲锋枪类；箱里的枪等级等于店里最高的武器许可证，没有故障，普通难度 470 信用点，轻松 409、困难 531、赤字连连 593（据 Books/gse_manual_zh.json:416、Books/gse_manual_zh.json:431）。'
    probability: '成色：较差 10%、一般 50%、良好 35%、极佳 5%'
  - source: '顾客卖枪'
    detail: '上层区公民在一档与二档里挑一把带来；下层区顾客里 19.4% 是帮派成员，会带二档枪来卖（据 GunSellers.cs:19、GunSellers.cs:36-40）。'
    probability: '下层区来客是帮派成员 19.4%'
related:
  - 'gse_w015'
  - 'gse_w027'
  - 'gse_w059'
  - 'gse_ammo_45'
notes: '六项属性依次为火力 79、风格 100、可靠性 59、后坐力控制 100、人机工效 35、精准度 42；风格与后坐力控制都是 100，可靠性偏低。frontier 厂牌，不进 Meridian Co 的制式目录（据 Catalog.cs:13、CorpLink.cs:101）。'
---
