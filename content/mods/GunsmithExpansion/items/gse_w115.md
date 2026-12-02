---
item_id: 'gse_w115'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'sell'
    text: '一档枪在店里是低级违禁品：没有 I 级武器许可证时加价 +35%，有证时按 I 级管制品加价 +17%。摆进展示柜后，自卫爱好者会为它出 290 至 390 信用点（第 14 天起 360 至 490），放进手枪柜也算。'
    source: '据 Books/gse_manual_zh.json:87、Books/gse_manual_zh.json:746'
  - type: 'order'
    text: '下层区公民防身的定制单要一级手枪、可靠性 40，它 45；上层区公民练习比赛的定制单要精准度 39、人机工效 20，它 47 与 44，两张单都能接。'
    source: '据 Books/gse_manual_zh.json:661'
  - type: 'craft'
    text: '可以测绘后打印：一级空白芯片配放大镜测绘，打印工作量 50，枪占 12 格用 2 份 3D 打印耗材，不要模组；打完框架拖一份枪械零件即成一整枪。'
    source: '据 Production.cs:84-101、Books/gse_manual_zh.json:366、Books/gse_manual_zh.json:369'
  - type: 'mod'
    text: '开导轨、枪管与下挂三个槽：导轨可装 gse_a005「闭窗」红点镜与 gse_a046「雪峰」远距瞄准镜，枪管可装 gse_a082「潜鸟」手枪消音器，下挂可装 gse_a090 侦察战术灯。'
    source: '据 Fittings.cs:620-1018、Items.cs:64-81'
sources:
  - source: '林肯军火行'
    detail: '好感度 Lv.0 起上架一档枪，要 I 级武器许可证；每天每种 1 把（据 LincolnGoods.cs:112-129、Books/gse_manual_zh.json:466）。'
  - source: '顾客卖枪与枪械箱'
    detail: '下层区公民与雇佣兵在 37 个一档型号里等概率挑一把带来，每个型号 2.6%；拨 4867 订手枪类枪械箱也常见，普通难度 210 信用点（据 GunSellers.cs:36-44、Books/gse_manual_zh.json:711、Books/gse_manual_zh.json:426-440）。'
    probability: '每个型号 2.6%'
  - source: 'CorpPresence 制式目录'
    detail: 'meridian 厂牌的枪被列进 Meridian Co 公司窗口的「制式」页，最低档位等于这把枪的档位（据 CorpLink.cs:96-119）。'
related:
  - 'gse_w003'
  - 'gse_w011'
  - 'gse_w058'
  - 'gse_w120'
notes: '六项属性依次为火力 46、风格 48、可靠性 45、后坐力控制 39、人机工效 44、精准度 47；各项都不突出但没有明显短板。「同类最佳」按 10 毫米算分合计 269，不到下层区的 309。用螺丝刀拆解只出 1 个枪械零件（据 Catalog.cs:112、Books/gse_manual_zh.json:678、Repair.cs:112-139）。'
---
