---
item_id: 'gse_w030'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'sell'
    text: '一级管制小口径步枪。I 级武器许可证摆进展示柜后,下层区公民按 50% 的基础概率来买;250 信用点,适合给低等级顾客走量'
    source: '据 gse_manual_zh.json 第 2 章 p005、GunsmithSign.cs:15'
  - type: 'process'
    text: '.22 口径用本体的 .22 手枪弹,复装机放 .22 复装模具可自己复装'
    source: '据 Reloader.cs:77-80、Ammo.cs:37-89'
  - type: 'process'
    text: '开导轨与枪管两个标准槽,共 7 件配件;只能装红点类瞄具与手枪消音器,没有弹匣槽,备用弹收纳只是数据里的外观'
    source: '据 Fittings.cs:703-706、Catalog.cs:140-211'
  - type: 'sell'
    text: '后坐力控制 100、火力只有 20;改枪单可点风格、后坐力控制或精准度,靠手枪消音器与红点都能达到一档的 8 点步长'
    source: '据 Catalog.cs:34、ModOrders.cs:105-148、183-203'
sources:
  - source: '林肯军火行'
    detail: '一级常规货,到店从好感 Lv.0 起每天备货 1 把,电话要 Lv.1 起才开放;价格按价值的 100% 至 145%(据 LincolnGoods.cs:130-171、432-443;gse_manual_zh.json 第 6 章 p025-p026)'
  - source: '卖枪的人'
    detail: '枪械霓虹灯牌招来的卖枪顾客只带一档枪,下层区公民与雇佣兵按 100:90 出现(据 GunSellers.cs:33-44;gse_manual_zh.json 第 2 章 p006)'
    probability: '卖枪来客 40%'
  - source: '退休枪匠的枪械箱'
    detail: '选小口径步枪类别,箱内枪的等级等于店里最高的武器许可证;成色为较差 10%、一般 50%、良好 35%、极佳 5%(据 gse_manual_zh.json 第 6 章 p022)'
  - source: '测绘与 3D 打印'
    detail: '一级枪可用一级空白芯片测绘(要放大镜),打印用 4 份 3D 打印耗材、不要模组(据 Production.cs:84-91、271-297;gse_manual_zh.json 第 5 章 p018-p019)'
related:
  - 'gse_w101'
  - 'gse_w060'
  - 'gse_w023'
  - 'gse_a082'
notes: '弹药威力低但后坐力控制 100,适合练习与打小型猎物;消音器是它唯一能改善风格的配件(据 Catalog.cs:34、Fittings.cs:703-706)。'
---
