---
item_id: 'gse_a008'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的枪管槽（枪口位置）：给后坐力控制 +29%、风格 +8%，固定加成 +9、+2，人机工效 −2%（固定 −1）（成色良好时把 gse_w105 的后坐力控制从 33 提到 51，人机工效从 30 降到 28）。允许清单只有 13 把精确步枪与狩猎步枪，例如 gse_w001、gse_w007、gse_w105、gse_w131、gse_w138。'
    source: '据 Catalog.cs:143、Fittings.cs:49-55、Items.cs:136-142、Items.cs:235-238'
  - type: 'order'
    text: '改枪单顾客会点名一项靠配件能提升的属性，要求提高 8/10/12 点（对应一、二、三档枪）；这件单件就能在 gse_w105 上把后坐力控制加 18 点，够得上三档枪的 12 点。改枪单只在符合条件的服务订单里占 50%。'
    source: '据 ModOrders.cs:17、ModOrders.cs:107-143、ModOrders.cs:175-181'
sources:
  - source: '林肯军火行 T2 配件'
    detail: '好感度到 Lv.1 后上架，属第二档（T2）；每种每天 3 件，到店与电话 3955 共用当日库存（据 LincolnGoods.cs:63-104、LincolnGoods.cs:181-184、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:479）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，取自《枪械目录》第 3 章的全部配件，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:19-52、Books/gse_manual_zh.json:419-421）。'
related:
  - 'gse_w105'
  - 'gse_a009'
  - 'gse_a074'
  - 'gse_a089'
notes: '枪口装置与消音器共用枪管槽：barrel 与 barrel_suppressor 在装配时都映射到枪管槽，所以一把枪不能同时装制退器和消音器（据 Mounting.cs:52-70）。本件只适配 13 把精确步枪与狩猎步枪，通用性远小于导轨类配件。'
---
