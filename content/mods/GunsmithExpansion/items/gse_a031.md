---
item_id: 'gse_a031'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的导轨槽：给风格 +21%、精准度 +28%，固定加成 +6、+8（成色良好时把 gse_w040 的风格从 64 提到 83，精准度从 71 提到 98）。允许清单有 53 把枪，包括 gse_w036、gse_w040、gse_w141 与游戏原有的 smg、shotgun。'
    source: '据 Catalog.cs:161、Fittings.cs:180-191、Items.cs:126-134、Items.cs:228-231、Items.cs:235-238'
  - type: 'order'
    text: '改枪单顾客会点名一项靠配件能提升的属性，要求提高 8/10/12 点（对应一、二、三档枪）；在 gse_w040 上单件给精准度 +27、风格 +19，两项都够三档枪的 12 点。改枪单只在符合条件的服务订单里占 50%。'
    source: '据 ModOrders.cs:17、ModOrders.cs:107-143、ModOrders.cs:175-181'
sources:
  - source: '林肯军火行 T3 配件'
    detail: '好感度到 Lv.2 后上架，属第三档（T3）；每种每天 3 件，到店与电话 3955 共用当日库存，Lv.4 时 T3、T4 每天备货翻倍为 6 件（据 LincolnGoods.cs:63-104、LincolnGoods.cs:181-184、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:479）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，取自《枪械目录》第 3 章的全部配件，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:19-52、Books/gse_manual_zh.json:419-421）。'
related:
  - 'gse_w040'
  - 'gse_w036'
  - 'gse_w002'
  - 'gse_a005'
  - 'gse_a025'
notes: '导轨槽只有一件的位置，装了全息瞄具就装不了瞄准镜或镜座（据 Mounting.cs:47-70、Items.cs:126-134）。它比 gse_a005 闭窗红点镜贵 5 信用点，精准度高 5 个点、风格低 1 个点，适配 53 把对 80 把；近战枪用它，远射枪仍要靠 gse_a025 之类的倍率镜。'
---

