---
item_id: 'gse_a013'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的枪管槽（消音器位置）：给风格 +23%、后坐力控制 +18%，固定加成 +7、+5，人机工效 −6%（固定 −2）（成色良好时把 gse_w012 的后坐力控制从 92 提到 113，风格从 77 提到 101，人机工效从 25 降到 21）。允许清单有 34 把枪，从 gse_w001 到 gse_w138 都有，是两件步枪消音器里通用的一件。'
    source: '据 Catalog.cs:148、Fittings.cs:91-99、Items.cs:136-142、Items.cs:235-238'
  - type: 'order'
    text: '改枪单顾客会点名一项靠配件能提升的属性，要求提高 8/10/12 点（对应一、二、三档枪）；在 gse_w012 上单件给后坐力控制 +21、风格 +24，都够三档枪的 12 点。改枪单只在符合条件的服务订单里占 50%。'
    source: '据 ModOrders.cs:17、ModOrders.cs:107-143、ModOrders.cs:175-181'
sources:
  - source: '林肯军火行 T2 配件'
    detail: '好感度到 Lv.1 后上架，属第二档（T2）；每种每天 3 件，到店与电话 3955 共用当日库存（据 LincolnGoods.cs:63-104、LincolnGoods.cs:181-184、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:479）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，取自《枪械目录》第 3 章的全部配件，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:19-52、Books/gse_manual_zh.json:419-421）。'
related:
  - 'gse_w012'
  - 'gse_a012'
  - 'gse_a028'
  - 'gse_a044'
notes: 'barrel_suppressor 映射到枪管槽，与枪口制退器二选一（据 Mounting.cs:52-70）。比同为 T2 的 gse_a012 多 1 个点后坐力、多扣 4 个点人机工效，价格相同，能装的枪多一倍。'
---
