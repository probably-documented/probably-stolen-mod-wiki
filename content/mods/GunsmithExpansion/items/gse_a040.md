---
item_id: 'gse_a040'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的下挂槽：给风格 +15%、后坐力控制 +12%、人机工效 +14%，固定加成 +5、+4、+4（成色良好时把 gse_w040 的风格从 64 提到 78，后坐力控制从 45 提到 54，人机工效从 58 提到 70）。允许清单有 12 把长枪，例如 gse_w036、gse_w040、gse_w047、gse_w116。'
    source: '据 Catalog.cs:165、Fittings.cs:213-220、Items.cs:152-158、Items.cs:228-231、Items.cs:235-238'
  - type: 'order'
    text: '改枪单顾客会点名一项靠配件能提升的属性，要求提高 8/10/12 点（对应一、二、三档枪）；在 gse_w040 上单件给风格 +14、后坐力控制 +9、人机工效 +12，风格和人机工效够三档枪的 12 点，后坐力控制差 3 点。改枪单只在符合条件的服务订单里占 50%。'
    source: '据 ModOrders.cs:17、ModOrders.cs:107-143、ModOrders.cs:175-181'
sources:
  - source: '林肯军火行 T1 配件'
    detail: '好感度 Lv.0 起就有，属第一档（T1）；每种每天 3 件，到店与电话 3955 共用当日库存（据 LincolnGoods.cs:63-104、LincolnGoods.cs:181-184、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:479）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，取自《枪械目录》第 3 章的全部配件，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:19-52、Books/gse_manual_zh.json:419-421）。'
related:
  - 'gse_w040'
  - 'gse_w036'
  - 'gse_a019'
  - 'gse_a020'
  - 'gse_a037'
notes: '它是最便宜的前握把之一（35 信用点，与 gse_a019 同价），但适配面只有 12 把，比 27 把的 gse_a020、gse_a037 窄。三项加成也略低：风格 +15 对 +16，后坐力控制 +12 对 +13，人机工效 +14 对 +16；优势只在价格。下挂槽只有一件的位置（据 Catalog.cs:165、Fittings.cs:213-220）。'
---

