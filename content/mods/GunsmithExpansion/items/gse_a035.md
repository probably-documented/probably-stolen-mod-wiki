---
item_id: 'gse_a035'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的下挂槽：给后坐力控制 +43%，人机工效 −19%（固定 +13、−6），成色良好时把 gse_w040 的后坐力控制从 45 提到 77、人机工效从 58 降到 40。允许清单有 19 把长枪，例如 gse_w001、gse_w012、gse_w040、gse_w131。'
    source: '据 Catalog.cs:163、Fittings.cs:196-203、Items.cs:152-158、Items.cs:228-231、Items.cs:235-238'
  - type: 'order'
    text: '改枪单顾客会点名一项靠配件能提升的属性，要求提高 8/10/12 点（对应一、二、三档枪）；在 gse_w040 上单件给后坐力控制 +32，远超三档枪的 12 点，人机工效则倒扣 18 点。改枪单只在符合条件的服务订单里占 50%。'
    source: '据 ModOrders.cs:17、ModOrders.cs:107-143、ModOrders.cs:175-181'
sources:
  - source: '林肯军火行 T2 配件'
    detail: '好感度到 Lv.1 后上架，属第二档（T2）；每种每天 3 件，到店与电话 3955 共用当日库存（据 LincolnGoods.cs:63-104、LincolnGoods.cs:181-184、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:479）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，取自《枪械目录》第 3 章的全部配件，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:19-52、Books/gse_manual_zh.json:419-421）。'
related:
  - 'gse_w040'
  - 'gse_w001'
  - 'gse_w012'
  - 'gse_a055'
notes: '两脚架架起来射击时才稳，说明框写的是“架起来射击时更稳”，效果体现在后坐力控制上。它是下挂件里后坐加成最高的一档，但人机工效 −19% 也最笨重；比 gse_a055 轻型两脚架贵 5 信用点，后坐加成多 5 个点，工效代价相同（据 Catalog.cs:163、Catalog.cs:870、Fittings.cs:196-203）。'
---

