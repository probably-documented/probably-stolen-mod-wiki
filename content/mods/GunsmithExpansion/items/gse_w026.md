---
item_id: 'gse_w026'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'sell'
    text: '二级管制冲锋枪。II 级武器许可证摆进展示柜后,雇佣兵按 40% 的基础概率来买;帮派成员只带二档枪,也会点这一类'
    source: '据 gse_manual_zh.json 第 2 章 p005-p006、GunSellers.cs:33-44'
  - type: 'process'
    text: '开导轨与枪管两个标准槽,共 14 件配件;枪管能上手枪消音器,导轨可装红点、棱镜瞄具与战术灯;没有枪托槽,折叠枪托不能换'
    source: '据 Fittings.cs:691-694、Catalog.cs:140-211'
  - type: 'sell'
    text: '冲锋枪类别,风格 95、后坐力控制 93,火力 81;人机工效 34 偏低,但导轨上的灯与握把类配件能把风格或精准度拉起来,适合风格与后坐力方向的改枪单'
    source: '据 Catalog.cs:30、ModOrders.cs:112-148、183-203'
  - type: 'process'
    text: '10 毫米口径用本体的 10 毫米手枪弹,复装机放 10 毫米复装模具可自己复装'
    source: '据 Reloader.cs:81-86、Ammo.cs:37-89'
sources:
  - source: '林肯军火行'
    detail: '二档常规货要好感 Lv.1 与 II 级武器许可证,到店每天备货 1 把,电话同价可订(据 LincolnGoods.cs:130-171、432-443;gse_manual_zh.json 第 6 章 p025)'
  - source: '卖枪的人'
    detail: '二档枪来自来卖枪的上层区公民与帮派成员;帮派成员只带二档枪(据 GunSellers.cs:33-63;gse_manual_zh.json 第 2 章 p006)'
    probability: '卖枪来客 40%,上层区卖家另有 25%'
  - source: '测绘与 3D 打印'
    detail: '二级枪可用二级空白芯片测绘(要便携式 X 射线扫描仪),打印要 3 个金属锭与金属打印、计算机数控两种模组(据 Production.cs:84-91、282-293;gse_manual_zh.json 第 5 章 p018-p019)'
related:
  - 'gse_w015'
  - 'gse_w027'
  - 'gse_w055'
  - 'gse_w067'
  - 'gse_a082'
notes: '没有枪托槽,枪托折叠只是数据里的外观;风格 95 与后坐力控制 93 是它的主要卖点(据 Catalog.cs:30、Fittings.cs:691-694)。'
---
