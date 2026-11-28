---
item_id: 'gse_a092'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的枪管槽：给风格 +9%、后坐力控制 +29%，人机工效 −2%，固定加成 +3、+9、−1（成色良好时把 gse_w017 的风格从 86 提到 96、后坐力控制从 83 提到 116，人机工效从 6 降到 4）。允许清单有 23 把长枪：10 把精确步枪、5 把狩猎步枪、4 把全威力步枪与 4 把机枪，例如 gse_w001、gse_w002、gse_w017、gse_w018、gse_w022、gse_w042、gse_w049。'
    source: '据 Catalog.cs:201、Fittings.cs:503-510、Items.cs:136-142、Items.cs:235-238'
  - type: 'order'
    text: '改枪单顾客会点名一项靠配件能提升的属性，要求提高 8/10/12 点（对应一、二、三档枪）；在 gse_w017 上单件给后坐力控制 +33 点，远超三档的 12 点；风格只 +10 点，对三档枪要求的 12 点还差 2 点。改枪单只在符合条件的服务订单里占 50%。'
    source: '据 ModOrders.cs:105-143、ModOrders.cs:175-181'
  - type: 'slot'
    text: '枪管槽只有一件的位置：与消音器、其他枪口装置互斥。它的人机工效代价只有 −2%，是同清单里最低的之一；后坐力控制 +29% 低于 gse_a100 的 +33%，但 gse_a100 只装中间威力步枪与轻机枪，两者清单不重叠，是精度步枪与狩猎步枪这一档的主要选择。'
    source: '据 Mounting.cs:56-70、Items.cs:206-211、Catalog.cs:201、Catalog.cs:206'
sources:
  - source: '林肯军火行 T2 配件'
    detail: '好感度到 Lv.1 后上架，属第二档（T2）；每种每天 3 件，到店与电话 3955 共用当日库存。价值 50，售价按难度是 50、58、65、73 信用点（据 LincolnGoods.cs:63-84、LincolnGoods.cs:176-185、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:487）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，从《枪械目录》第 3 章的配件里抽，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:37-51、BlindBoxes.cs:226-276、Books/gse_manual_zh.json:419-421）。'
related:
  - 'gse_w017'
  - 'gse_a089'
  - 'gse_a100'
  - 'gse_a074'
notes: '六项属性依次为火力、风格、可靠性、后坐力控制、人机工效、精准度；本件只动风格、后坐力控制与人机工效，占枪管槽。说明框里的“减小后坐力和枪口焰”来自枪口装置这一类别的通用描述（据 Catalog.cs:862）。'
---
