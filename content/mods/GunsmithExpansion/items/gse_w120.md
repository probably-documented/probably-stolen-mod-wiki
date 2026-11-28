---
item_id: 'gse_w120'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'sell'
    text: '一档枪在店里是低级违禁品：没有 I 级武器许可证时加价 +35%，有证时按 I 级管制品加价 +17%。摆进展示柜后，自卫爱好者会为它出 290 至 390 信用点（第 14 天起 360 至 490），放进手枪柜也算。'
    source: '据 Books/gse_manual_zh.json:87、Books/gse_manual_zh.json:746'
  - type: 'order'
    text: '上层区公民收藏枪的定制单要一级左轮、风格 50，它 58；收藏家收左轮时风格门槛 58，它正好够，但还要合法、成色极佳或全新，且店里有 II 级或 III 级许可证。'
    source: '据 Books/gse_manual_zh.json:661、Books/gse_manual_zh.json:628'
  - type: 'craft'
    text: '可以测绘后打印：一级空白芯片配放大镜测绘，打印工作量 50，枪占 12 格用 2 份 3D 打印耗材，不要模组；打完框架拖一份枪械零件即成一整枪。'
    source: '据 Production.cs:84-101、Books/gse_manual_zh.json:366、Books/gse_manual_zh.json:369'
  - type: 'mod'
    text: '没有任何配件槽：数据里的槽位是 None，Fittings 的槽位表也没有收录它，本 mod 的瞄具、握把与消音器都装不上。'
    source: '据 Fittings.cs:620-1018、Items.cs:64-81'
sources:
  - source: '林肯军火行'
    detail: '好感度 Lv.0 起上架一档枪，要 I 级武器许可证；每天每种 1 把（据 LincolnGoods.cs:112-129、Books/gse_manual_zh.json:466）。'
  - source: '顾客卖枪与枪械箱'
    detail: '下层区公民与雇佣兵在 37 个一档型号里等概率挑一把带来，每个型号 2.6%；拨 4867 订左轮类枪械箱也常见，普通难度 220 信用点（据 GunSellers.cs:36-44、Books/gse_manual_zh.json:711、Books/gse_manual_zh.json:426-440）。'
    probability: '每个型号 2.6%'
related:
  - 'gse_w031'
  - 'gse_w033'
  - 'gse_w094'
  - 'gse_w100'
notes: '六项属性依次为火力 39、风格 58、可靠性 56、后坐力控制 36、人机工效 44、精准度 54；火力与后坐控制偏低，风格够收藏家的左轮门槛。「同类最佳」按 .22 SR 算分合计 287，不到下层区的 336。用螺丝刀拆解只出 1 个枪械零件（据 Catalog.cs:117、Books/gse_manual_zh.json:678、Repair.cs:112-139）。'
---
