---
item_id: 'gse_a033'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的特殊槽（握把类）：给风格 +7%、后坐力控制 +2%、人机工效 +7%，固定加成 +2、+1、+2（成色良好时把 gse_w001 的风格从 90 提到 98，后坐力控制从 88 提到 90，人机工效从 1 提到 3）。允许清单有 8 把长枪：gse_w001、gse_w007、gse_w025、gse_w040、gse_w070、gse_w105、gse_w110、gse_w131；特殊槽配件装上后不画在枪上。'
    source: '据 Catalog.cs:162、Fittings.cs:192-195、Items.cs:165-175、Items.cs:228-231、Items.cs:235-238'
  - type: 'order'
    text: '改枪单顾客会点名一项靠配件能提升的属性，要求提高 8/10/12 点（对应一、二、三档枪）；gse_w001 是三档枪、要 12 点，它单件给风格 +8、后坐力控制 +2、人机工效 +2，三项都够不上，风格也还差 4 点，要再叠 gse_a018 手枪握把或 gse_a065 底盘握把。改枪单只在符合条件的服务订单里占 50%。'
    source: '据 ModOrders.cs:17、ModOrders.cs:107-143、ModOrders.cs:175-181'
sources:
  - source: '林肯军火行 T1 配件'
    detail: '好感度 Lv.0 起就有，属第一档（T1）；每种每天 3 件，到店与电话 3955 共用当日库存（据 LincolnGoods.cs:63-104、LincolnGoods.cs:181-184、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:479）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，取自《枪械目录》第 3 章的全部配件，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:19-52、Books/gse_manual_zh.json:419-421）。'
related:
  - 'gse_w001'
  - 'gse_w007'
  - 'gse_w040'
  - 'gse_a018'
  - 'gse_a065'
notes: '它是握把类里最便宜的一件（25 信用点），但三项加成也都最小；与 gse_a018 手枪握把适配同一批 8 把长枪，可以各占一个特殊槽叠加。握把走特殊槽，不占导轨、枪管或下挂，也不会画到枪的贴图上（据 Fittings.cs:192-195、Items.cs:165-175、Books/gse_catalog_zh.json:194-195）。'
---

