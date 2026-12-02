---
item_id: 'gse_w001'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'sell'
    text: '三档枪在店里是高级违禁品：没有 III 级武器许可证时加价 +100%，有证时按 III 级管制品加价 +50%。摆进枪柜或展示柜后，由店里最高的许可证决定招来哪一层买枪的顾客。'
    source: '据 Books/gse_manual_zh.json:81、Books/gse_manual_zh.json:466'
  - type: 'order'
    text: '特警的长期合同要三级管制的精确步枪，合法且可靠性至少 66，它可靠性 74 能交；特级佣兵的定制单要精准度 87、火力 91，它精准度只有 86，差 1 点交不了。'
    source: '据 Books/gse_manual_zh.json:607、Books/gse_manual_zh.json:645'
  - type: 'craft'
    text: '可以测绘后打印：三级空白芯片配便携式 X 射线扫描仪测绘，打印工作量 80，用 4 个高纯度以上金属锭，要金属打印模组、计算机数控模组与一个质量模组；机匣打出后拖一份枪械零件装成整枪，成色全新并带「本店自造」。'
    source: '据 Production.cs:84-101、Books/gse_manual_zh.json:327'
  - type: 'mod'
    text: '开导轨、枪管、下挂与三个特殊槽，共 25 件配件可装，例如 gse_a008「宽口」枪口制退器、gse_a014「天顶」远距瞄准镜、gse_a055 轻型两脚架。'
    source: '据 Fittings.cs:620-660、Items.cs:64-81'
sources:
  - source: '林肯军火行'
    detail: '好感度 Lv.2 起上架三档枪，要 III 级武器许可证；每天每种 1 把，Lv.2 时成色良好与极佳各半，Lv.3 起还会出现全新（据 LincolnGoods.cs:112-129、Books/gse_manual_zh.json:466）。'
  - source: '退休枪匠的枪械箱'
    detail: '拨 4867 订「枪械箱」并指定精确步枪类；箱里的枪等级等于店里最高的武器许可证，没有故障，普通难度 860 信用点，轻松 748、困难 972、赤字连连 1084（据 Books/gse_manual_zh.json:416、Books/gse_manual_zh.json:431）。'
    probability: '成色：较差 10%、一般 50%、良好 35%、极佳 5%'
  - source: 'CorpPresence 制式目录'
    detail: 'meridian 厂牌的枪被列进 Meridian Co 公司窗口的「制式」页，最低档位等于这把枪的档位；没装 CorpPresence 时没有这条来路（据 CorpLink.cs:96-119）。'
related:
  - 'gse_w007'
  - 'gse_w017'
  - 'gse_w028'
  - 'gse_ammo_762'
notes: '六项属性依次为火力 100、风格 90、可靠性 74、后坐力控制 88、人机工效 1、精准度 86；火力与后坐控制很高，人机工效只有 1，端着很笨重（据 Catalog.cs:9、Text.cs:155-160）。'
---
