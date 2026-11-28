---
item_id: 'gse_w012'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'sell'
    text: '三档枪在店里是高级违禁品：没有 III 级武器许可证时加价 +100%，有证时按 III 级管制品加价 +50%。摆进枪柜或展示柜后，由店里最高的许可证决定招来哪一层买枪的顾客。'
    source: '据 Books/gse_manual_zh.json:81、Books/gse_manual_zh.json:466'
  - type: 'order'
    text: '特警与特级佣兵的三级合同都能接：特警要合法性加可靠性 66，它 72；特级佣兵要可靠性 66、后坐力控制 45，它 72 与 92。治安部的中间威力步枪合同要可靠性 90、革命军要火力 125，都够不到。'
    source: '据 Books/gse_manual_zh.json:607'
  - type: 'craft'
    text: '可以测绘后打印：三级空白芯片配便携式 X 射线扫描仪测绘，打印工作量 80，用 4 个高纯度以上金属锭（枪占 33 格，属 25 格以上一档），要金属打印与计算机数控模组外加一个质量模组。'
    source: '据 Production.cs:84-101、Books/gse_manual_zh.json:327'
  - type: 'mod'
    text: '开导轨、枪管、弹匣、下挂四个槽，共 39 件配件可装，包括 30 发步枪弹匣 gse_a048、60 发弹鼓 gse_a057、斜角前握把 gse_a020 与 gse_a012「双膛」步枪消音器。'
    source: '据 Fittings.cs:620-1018、Items.cs:64-81'
sources:
  - source: '林肯军火行'
    detail: '好感度 Lv.2 起上架三档枪，要 III 级武器许可证；每天每种 1 把，Lv.2 时成色良好与极佳各半（据 LincolnGoods.cs:112-129、Books/gse_manual_zh.json:466）。'
  - source: '退休枪匠的枪械箱'
    detail: '拨 4867 订「枪械箱」并指定中间威力步枪类；箱里的枪等级等于店里最高的武器许可证，没有故障，普通难度 790 信用点，轻松 687、困难 893、赤字连连 996（据 Books/gse_manual_zh.json:416、Books/gse_manual_zh.json:431）。'
    probability: '成色：较差 10%、一般 50%、良好 35%、极佳 5%'
  - source: 'CorpPresence 制式目录'
    detail: 'meridian 厂牌的枪被列进 Meridian Co 公司窗口的「制式」页，最低档位等于这把枪的档位（据 CorpLink.cs:96-119）。'
related:
  - 'gse_w036'
  - 'gse_w040'
  - 'gse_w048'
  - 'gse_ammo_556'
notes: '六项属性依次为火力 73、风格 77、可靠性 72、后坐力控制 92、人机工效 25、精准度 70；后坐控制突出，火力在三级步枪里偏低。「同类最佳」按中间威力步枪弹算分合计 409，不到上层区的 441（据 Catalog.cs:19、Books/gse_manual_zh.json:667）。'
---
