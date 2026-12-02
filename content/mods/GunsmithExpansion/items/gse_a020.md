---
item_id: 'gse_a020'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的下挂槽：给风格 +16%、后坐力控制 +12%、人机工效 +15%，固定加成 +5、+4、+5（成色良好时把 gse_w040 的风格从 64 提到 79，后坐力控制从 45 提到 54，人机工效从 58 提到 71）。允许清单有 27 把，包括 gse_w012、gse_w040、gse_w133 与游戏原有的 smg。'
    source: '据 Catalog.cs:154、Fittings.cs:129-137、Items.cs:152-158、Items.cs:228-231、Items.cs:235-238'
  - type: 'order'
    text: '改枪单顾客会点名一项靠配件能提升的属性，要求提高 8/10/12 点（对应一、二、三档枪）；在 gse_w040 上单件给风格 +15、后坐力控制 +9、人机工效 +13，风格和人机工效够三档枪的 12 点，后坐力控制差 3 点。改枪单只在符合条件的服务订单里占 50%。'
    source: '据 ModOrders.cs:17、ModOrders.cs:107-143、ModOrders.cs:175-181'
sources:
  - source: '林肯军火行 T2 配件'
    detail: '好感度到 Lv.1 后上架，属第二档（T2）；每种每天 3 件，到店与电话 3955 共用当日库存（据 LincolnGoods.cs:63-104、LincolnGoods.cs:181-184、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:479）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，取自《枪械目录》第 3 章的全部配件，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:19-52、Books/gse_manual_zh.json:419-421）。'
related:
  - 'gse_w040'
  - 'gse_w012'
  - 'gse_w036'
  - 'gse_a019'
  - 'gse_a030'
notes: '27 把的允许清单让它成为本批前握把里最通用的一件之一；与 gse_a037 短垂直前握把同价 40 信用点、同一批 27 把枪，但 gse_a037 的风格相同、后坐与工效各高 1 点，因此本件更像通用款而不是最优款。下挂槽只有一件的位置（据 Catalog.cs:154、Fittings.cs:129-137）。'
---

