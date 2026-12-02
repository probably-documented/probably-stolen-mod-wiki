---
item_id: 'gse_a010'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的下挂槽：给风格 +13%、后坐力控制 +16%、人机工效 +12%，固定加成 +4、+5、+4（成色良好时把 gse_w040 的后坐力控制从 45 提到 57，人机工效从 58 提到 68，风格从 64 提到 76）。允许清单有 27 把枪，包括 gse_w040、gse_w012、gse_w133 等长枪与游戏原有的 smg；目标枪要开下挂槽。'
    source: '据 Catalog.cs:145、Fittings.cs:65-72、Items.cs:154-158、Items.cs:235-238'
  - type: 'order'
    text: '改枪单顾客会点名一项靠配件能提升的属性，要求提高 8/10/12 点（对应一、二、三档枪）；在 gse_w040 上单件给后坐力控制 +12、人机工效 +10、风格 +12，后坐力刚好够三档枪的 12 点，人机工效差 2 点要靠别的配件补。改枪单只在符合条件的服务订单里占 50%。'
    source: '据 ModOrders.cs:17、ModOrders.cs:107-143、ModOrders.cs:175-181'
sources:
  - source: '林肯军火行 T1 配件'
    detail: '好感度 Lv.0 起就有，属第一档（T1）；每种每天 3 件，到店与电话 3955 共用当日库存（据 LincolnGoods.cs:63-104、LincolnGoods.cs:181-184、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:479）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，取自《枪械目录》第 3 章的全部配件，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:19-52、Books/gse_manual_zh.json:419-421）。'
related:
  - 'gse_w040'
  - 'gse_a019'
  - 'gse_a020'
  - 'gse_a030'
notes: '下挂槽一件的位置：装了下挂前握把或战术灯就装不了本件（据 Mounting.cs:47-70）。它同时抬后坐力控制与人机工效，是少数两项都不吃亏的下挂件。'
---
