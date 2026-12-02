---
item_id: 'gse_a107'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的下挂槽：给风格 +17%、人机工效 +17%，固定加成各 +5（成色良好时把 gse_w012 的风格从 77 提到 95、人机工效从 25 提到 34）。允许清单有 35 把枪，以本 mod 的二、三档长枪为主，另加游戏原有的 smg；清单里本 mod 的枪都开下挂槽，所以这件是能直接装上的照明件。'
    source: '据 Catalog.cs:209、Fittings.cs:592-599、Items.cs:156-163、Items.cs:235-238'
  - type: 'order'
    text: '改枪单顾客会点名一项靠配件能提升的属性，要求提高 8/10/12 点（对应一、二、三档枪）；在 gse_w012 上单件把风格加 18 点，够三档枪的 12 点门槛，人机工效只加 9 点，只够一档的 8 点。改枪单只在符合条件的服务订单里占 50%。'
    source: '据 ModOrders.cs:17、ModOrders.cs:105-110、ModOrders.cs:118-149、ModOrders.cs:175-181'
  - type: 'repair'
    text: '修枪顾客里每 3 位有 1 位要求「修好之后顺便优化」，这类单子的预算同时覆盖修理费与配件钱，装上去的配件按枪的当前属性参与验收，合计超预算就不满足要求行。'
    source: '据 RepairOrders.cs:45、RepairOrders.cs:129-132、RepairOrders.cs:576-584'
sources:
  - source: '林肯军火行 T2 配件'
    detail: '好感度到 Lv.1 后上架，是四档配件里的第二档；每种每天 3 件，到店与电话 3955 共用当日库存，第二档不享受 Lv.4 的翻倍。价值 50（据 LincolnGoods.cs:63-104、LincolnGoods.cs:176-185、LincolnGoods.cs:531-537）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，从全部 72 个配件里随机抽，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:21、37、45-51、226-276）。'
related:
  - 'gse_w012'
  - 'gse_w131'
  - 'gse_a090'
  - 'gse_a103'
notes: '同为下挂灯，a090 侦察战术灯给风格 +20%、人机工效 +17%，价值 55，适配 34 把枪；a107 风格少 3%、便宜 5 信用点，通用性只多一把 smg，两件基本可以互换（据 Catalog.cs:200、Catalog.cs:209）。六项属性依次为火力、风格、可靠性、后坐力控制、人机工效、精准度，本件只动风格与人机工效。'
---
