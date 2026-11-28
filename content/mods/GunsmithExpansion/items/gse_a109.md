---
item_id: 'gse_a109'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的弹匣槽：增加装弹量，给火力 +32%、风格 +10%、人机工效 −22%，固定加成 +10、+3、−7（成色良好时把 gse_w012 的火力从 73 提到 106、风格从 77 提到 87、人机工效从 25 降到 12）。'
    source: '据 Catalog.cs:210、Fittings.cs:602-607、Items.cs:148-151、Items.cs:235-238'
  - type: 'caliber'
    text: '弹匣只装同口径的枪：这件写的是适用口径 5.56 毫米，允许清单 12 把全是 5.56 的中间威力步枪，占本 mod 19 把 5.56 枪里的 12 把；装不到 7.62、12 号或 .22 的枪上，同口径的 gse_w054、gse_w063、gse_w071、gse_w103、gse_w111、gse_w123、gse_w141 也不在清单里。'
    source: '据 Items.cs:198-201、Catalog.cs:210、Fittings.cs:602-607'
  - type: 'order'
    text: '改枪单顾客会点名一项靠配件能提升的属性，要求提高 8/10/12 点（对应一、二、三档枪）；在 gse_w012 上单件把火力加 33 点，三档枪的 12 点门槛够得上，风格只加 10 点，刚好够二档的 10 点。改枪单只在符合条件的服务订单里占 50%。'
    source: '据 ModOrders.cs:17、ModOrders.cs:105-110、ModOrders.cs:118-149、ModOrders.cs:175-181'
sources:
  - source: '林肯军火行 T2 配件'
    detail: '好感度到 Lv.1 后上架，是四档配件里的第二档；每种每天 3 件，到店与电话 3955 共用当日库存，第二档不享受 Lv.4 的翻倍。价值 40（据 LincolnGoods.cs:63-104、LincolnGoods.cs:176-185、LincolnGoods.cs:531-537）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，从全部 72 个配件里随机抽，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:21、37、45-51、226-276）。'
related:
  - 'gse_w012'
  - 'gse_w116'
  - 'gse_a057'
  - 'gse_a079'
  - 'gse_a048'
notes: '与 a057 60 发弹鼓、a079 60 发长弹匣适用同样 12 把 5.56 枪：a109 火力 +32% 是同类里最高的，但人机工效 −22% 扣得最狠、风格只 +10%；a079 火力 +27%、工效只 −14%，价值 35 更便宜（据 Catalog.cs:193、Catalog.cs:210）。'
---
