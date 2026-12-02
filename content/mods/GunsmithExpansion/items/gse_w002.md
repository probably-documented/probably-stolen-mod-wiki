---
item_id: 'gse_w002'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'sell'
    text: '三档枪在店里是高级违禁品：没有 III 级武器许可证时加价 +100%，有证时按 III 级管制品加价 +50%。摆进枪柜或展示柜后，由店里最高的许可证决定招来哪一层买枪的顾客。'
    source: '据 Books/gse_manual_zh.json:81、Books/gse_manual_zh.json:466'
  - type: 'order'
    text: '特级佣兵与特警的三级合同都能接：前者要可靠性 66、后坐力控制 45，它两项是 74 与 77；革命军合同要火力 125，它只有 100，接不了。'
    source: '据 Books/gse_manual_zh.json:607'
  - type: 'craft'
    text: '可以测绘后打印：三级空白芯片配便携式 X 射线扫描仪测绘，打印工作量 80，用 4 个高纯度以上金属锭，要金属打印模组、计算机数控模组与一个质量模组；装成整枪后成色全新并带「本店自造」。'
    source: '据 Production.cs:84-101、Books/gse_manual_zh.json:327'
  - type: 'mod'
    text: '开导轨与枪管两个槽，共 22 件配件可装，例如 gse_a092 三叉消焰补偿器、gse_a046「雪峰」远距瞄准镜、gse_a035 握把式两脚架。'
    source: '据 Fittings.cs:620-640、Items.cs:64-81'
sources:
  - source: '林肯军火行'
    detail: '好感度 Lv.2 起上架三档枪，要 III 级武器许可证；每天每种 1 把，Lv.2 时成色良好与极佳各半（据 LincolnGoods.cs:112-129、Books/gse_manual_zh.json:466）。'
  - source: '退休枪匠的枪械箱'
    detail: '拨 4867 订「枪械箱」并指定全威力步枪类；箱里的枪等级等于店里最高的武器许可证，没有故障，普通难度 840 信用点，轻松 730、困难 950、赤字连连 1059（据 Books/gse_manual_zh.json:416、Books/gse_manual_zh.json:431）。'
    probability: '成色：较差 10%、一般 50%、良好 35%、极佳 5%'
  - source: 'CorpPresence 制式目录'
    detail: 'meridian 厂牌的枪被列进 Meridian Co 公司窗口的「制式」页，最低档位等于这把枪的档位（据 CorpLink.cs:96-119）。'
related:
  - 'gse_w049'
  - 'gse_w079'
  - 'gse_w117'
  - 'gse_ammo_762'
notes: '六项属性依次为火力 100、风格 97、可靠性 74、后坐力控制 77、人机工效 8、精准度 78；「同类最佳」按口径算分，它六项合计 434，过了雇佣兵对全威力步枪弹的 419 门槛，不到上层区的 446（据 Catalog.cs:10、Books/gse_manual_zh.json:667）。'
---
