---
item_id: 'gse_w027'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'sell'
    text: '二级管制冲锋枪。II 级武器许可证摆进展示柜后,雇佣兵按 40% 的基础概率来买;也是二档冲锋枪定制单的候选型号'
    source: '据 gse_manual_zh.json 第 2 章 p005、GunSellers.cs:33-44'
  - type: 'limit'
    text: '只开一个枪管槽,全 mod 只有手枪消音器装得上;导轨、枪托、弹匣与下挂四个槽在枪上被关掉,其他配件都装不进去'
    source: '据 Fittings.cs:695-698、Items.cs:132-175'
  - type: 'sell'
    text: '冲锋枪类别,风格 100、后坐力控制 93,靠手枪消音器的 27% 风格与 15% 后坐力加成仍能接风格或后坐力方向的改枪单;人机工效 38 与可靠性 59 是较低的两项'
    source: '据 Catalog.cs:31、ModOrders.cs:112-148、183-203'
  - type: 'process'
    text: '10 毫米口径用本体的 10 毫米手枪弹,复装机放 10 毫米复装模具可自己复装'
    source: '据 Reloader.cs:81-86、Ammo.cs:37-89'
sources:
  - source: '林肯军火行'
    detail: '二档常规货要好感 Lv.1 与 II 级武器许可证,到店每天备货 1 把,电话同价可订(据 LincolnGoods.cs:130-171、432-443;gse_manual_zh.json 第 6 章 p025)'
  - source: '卖枪的人'
    detail: '二档枪来自来卖枪的上层区公民与帮派成员;普通卖枪顾客只带一档(据 GunSellers.cs:33-63;gse_manual_zh.json 第 2 章 p006)'
    probability: '卖枪来客 40%,上层区卖家另有 25%'
  - source: '测绘与 3D 打印'
    detail: '二级枪可用二级空白芯片测绘(要便携式 X 射线扫描仪),打印要 3 个金属锭与金属打印、计算机数控两种模组(据 Production.cs:84-91、282-293;gse_manual_zh.json 第 5 章 p018-p019)'
related:
  - 'gse_w015'
  - 'gse_w026'
  - 'gse_w055'
  - 'gse_w067'
  - 'gse_a082'
notes: '螺旋弹仓是数据里的固定供弹结构,没有弹匣槽可换;配件只认枪管一件(据 Catalog.cs:31、Fittings.cs:695-698)。'
---
