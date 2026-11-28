---
item_id: 'gse_a025'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的导轨槽：给风格 +19%、精准度 +34%，人机工效 −10%（固定 +6、+10、−3），成色良好时把 gse_w002 的精准度从 78 提到 114、风格从 97 提到 121、人机工效从 8 降到 4。允许清单有 33 把枪，例如 gse_w002、gse_w012、gse_w036、gse_w141。'
    source: '据 Catalog.cs:157、Fittings.cs:146-155、Items.cs:126-134、Items.cs:228-231、Items.cs:235-238'
  - type: 'order'
    text: '改枪单顾客会点名一项靠配件能提升的属性，要求提高 8/10/12 点（对应一、二、三档枪）；在 gse_w002 上单件给精准度 +36、风格 +24，两项都够三档枪的 12 点，人机工效则倒扣 4 点。改枪单只在符合条件的服务订单里占 50%。'
    source: '据 ModOrders.cs:17、ModOrders.cs:107-143、ModOrders.cs:175-181'
sources:
  - source: '林肯军火行 T3 配件'
    detail: '好感度到 Lv.2 后上架，属第三档（T3）；每种每天 3 件，到店与电话 3955 共用当日库存，Lv.4 时 T3、T4 每天备货翻倍为 6 件（据 LincolnGoods.cs:63-104、LincolnGoods.cs:181-184、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:479）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，取自《枪械目录》第 3 章的全部配件，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:19-52、Books/gse_manual_zh.json:419-421）。'
related:
  - 'gse_w002'
  - 'gse_w012'
  - 'gse_w040'
  - 'gse_a031'
  - 'gse_a014'
notes: '导轨槽只有一件的位置，装了低倍率镜就装不了红点镜或远距瞄准镜（据 Mounting.cs:47-70、Items.cs:126-134）。它比 gse_a014 天顶远距瞄准镜便宜 20 信用点，精准度少 14 个点，但人机工效只扣 10% 而不是 15%，适合中距离而不是架枪远射。'
---

