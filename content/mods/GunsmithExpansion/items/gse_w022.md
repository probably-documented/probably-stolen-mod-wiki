---
item_id: 'gse_w022'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'sell'
    text: '二级管制狩猎步枪。II 级武器许可证摆进展示柜后,雇佣兵按 40% 的基础概率来买;来卖枪的帮派成员也带二档枪'
    source: '据 gse_manual_zh.json 第 2 章 p005-p006、GunSellers.cs:33-44'
  - type: 'process'
    text: '开导轨与枪管两个标准槽,共 17 件配件;枪管只认三叉消焰补偿器与三种消音器,没有其他枪口装置;导轨以瞄准镜和红点为主,不能换弹匣'
    source: '据 Fittings.cs:679-682、Catalog.cs:140-211'
  - type: 'sell'
    text: '狩猎步枪类别,风格 96、火力 95,人机工效 2;改枪单可点风格、后坐力控制或精准度,靠枪口配件与瞄准镜提升'
    source: '据 Catalog.cs:27、ModOrders.cs:112-148、183-203'
  - type: 'process'
    text: '762 口径用全威力步枪弹,复装机放 762 复装模具可自己复装'
    source: '据 Ammo.cs:57-61、Reloader.cs:98-106'
sources:
  - source: '林肯军火行'
    detail: '二档常规货要好感 Lv.1 与 II 级武器许可证,到店每天备货 1 把,电话同价可订(据 LincolnGoods.cs:130-171、432-443;gse_manual_zh.json 第 6 章 p025)'
  - source: '卖枪的人'
    detail: '二档枪来自来卖枪的上层区公民与帮派成员;下层区公民与普通雇佣兵只带一档(据 GunSellers.cs:33-63;gse_manual_zh.json 第 2 章 p006)'
    probability: '卖枪来客 40%,上层区卖家另有 25%'
  - source: '测绘与 3D 打印'
    detail: '二级枪可用二级空白芯片测绘(要便携式 X 射线扫描仪),打印要 3 个金属锭与金属打印、计算机数控两种模组(据 Production.cs:84-91、282-293;gse_manual_zh.json 第 5 章 p018-p019)'
related:
  - 'gse_w018'
  - 'gse_w090'
  - 'gse_w109'
  - 'gse_a092'
  - 'gse_ammo_762'
notes: '风格 96 与火力 95 都接近满值,代价是人机工效 2;导轨上没有机械瞄具可用(据 Catalog.cs:27、Fittings.cs:679-682)。'
---
