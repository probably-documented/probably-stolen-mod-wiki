---
item_id: 'gse_w007'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'sell'
    text: '三档枪在店里是高级违禁品：没有 III 级武器许可证时加价 +100%，有证时按 III 级管制品加价 +50%。摆进枪柜或展示柜后，由店里最高的许可证决定招来哪一层买枪的顾客。'
    source: '据 Books/gse_manual_zh.json:81、Books/gse_manual_zh.json:466'
  - type: 'order'
    text: '特级佣兵的精确步枪定制单要精准度 87、火力 91，它 92 与 100 都过线；「同类最佳」按全威力步枪弹算分合计 447，达到上层区顾客要求的 446。'
    source: '据 Books/gse_manual_zh.json:645、Books/gse_manual_zh.json:667'
  - type: 'craft'
    text: '可以测绘后打印：三级空白芯片配便携式 X 射线扫描仪测绘，打印工作量 80，用 4 个高纯度以上金属锭（枪占 24 格，属 19 至 24 格一档），要金属打印与计算机数控模组外加一个质量模组。'
    source: '据 Production.cs:84-101、Books/gse_manual_zh.json:327'
  - type: 'mod'
    text: '开导轨、枪管、下挂与三个特殊槽，共 25 件配件可装，与 gse_w001 是同一份清单：枪口装置、远距瞄准镜与两脚架都能上。'
    source: '据 Fittings.cs:620-660、Items.cs:64-81'
sources:
  - source: '林肯军火行'
    detail: '好感度 Lv.2 起上架三档枪，要 III 级武器许可证；每天每种 1 把，Lv.2 时成色良好与极佳各半（据 LincolnGoods.cs:112-129、Books/gse_manual_zh.json:466）。'
  - source: '退休枪匠的枪械箱'
    detail: '拨 4867 订「枪械箱」并指定精确步枪类；箱里的枪等级等于店里最高的武器许可证，没有故障，普通难度 860 信用点（据 Books/gse_manual_zh.json:416、Books/gse_manual_zh.json:431）。'
    probability: '成色：较差 10%、一般 50%、良好 35%、极佳 5%'
  - source: 'CorpPresence 制式目录'
    detail: 'meridian 厂牌的枪被列进 Meridian Co 公司窗口的「制式」页，最低档位等于这把枪的档位（据 CorpLink.cs:96-119）。'
related:
  - 'gse_w001'
  - 'gse_w017'
  - 'gse_w028'
  - 'gse_w042'
notes: '六项属性依次为火力 100、风格 94、可靠性 74、后坐力控制 86、人机工效 1、精准度 92；比 gse_w001 更准、风格更高，人机工效同样只有 1（据 Catalog.cs:14、Text.cs:155-160）。用螺丝刀拆解可得 7 个枪械零件（据 Repair.cs:112-139）。'
---
