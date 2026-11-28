---
item_id: 'gse_a016'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的枪托槽：给风格 +22%、后坐力控制 +50%，固定加成 +7、+15，人机工效 −30%（固定 −9）（成色良好时把 gse_w015 的后坐力控制从 36 提到 69，风格从 67 提到 88，人机工效从 50 降到 26）。允许清单有 15 把枪，例如 gse_w015、gse_w025、gse_w036、gse_w105、gse_w131，以及游戏原有的 smg。'
    source: '据 Catalog.cs:150、Fittings.cs:110-116、Items.cs:124-128、Items.cs:235-238'
  - type: 'order'
    text: '改枪单顾客会点名一项靠配件能提升的属性，要求提高 8/10/12 点（对应一、二、三档枪）；在 gse_w015 上单件给后坐力控制 +33、风格 +21，够三档枪的 12 点。改枪单只在符合条件的服务订单里占 50%。'
    source: '据 ModOrders.cs:17、ModOrders.cs:107-143、ModOrders.cs:175-181'
sources:
  - source: '林肯军火行 T2 配件'
    detail: '好感度到 Lv.1 后上架，属第二档（T2）；每种每天 3 件，到店与电话 3955 共用当日库存（据 LincolnGoods.cs:63-104、LincolnGoods.cs:181-184、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:479）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，取自《枪械目录》第 3 章的全部配件，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:19-52、Books/gse_manual_zh.json:419-421）。'
related:
  - 'gse_w015'
  - 'gse_a052'
  - 'gse_a058'
  - 'gse_a060'
notes: '后坐力控制 +50% 在枪托类配件里属最高的一档，代价是人机工效 −30%，比多数枪托更笨重。枪托槽一件的位置，装它就不能装折叠精确枪托或可调精确枪托（据 Catalog.cs:150、Mounting.cs:47-70）。'
---
