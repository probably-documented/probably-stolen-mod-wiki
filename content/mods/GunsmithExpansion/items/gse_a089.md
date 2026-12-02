---
item_id: 'gse_a089'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的枪管槽：给风格 +10%、后坐力控制 +28%，人机工效 −7%，固定加成 +3、+8、−2（成色良好时把 gse_w012 的风格从 77 提到 87、后坐力控制从 92 提到 125，人机工效从 25 降到 21）。允许清单只有 17 把长枪：16 把中间威力步枪（gse_w012、gse_w036、gse_w040、gse_w048、gse_w051、gse_w056、gse_w070、gse_w075、gse_w080、gse_w103、gse_w110、gse_w111、gse_w113、gse_w116、gse_w123 等）和一把轻机枪 gse_w054。'
    source: '据 Catalog.cs:199、Fittings.cs:485-491、Items.cs:136-142、Items.cs:235-238'
  - type: 'order'
    text: '改枪单顾客会点名一项靠配件能提升的属性，要求提高 8/10/12 点（对应一、二、三档枪）；在 gse_w012 上单件就把后坐力控制加 33 点，远超三档的 12 点，风格只加 10 点，比三档要求差 2 点。它是最专一的后坐力配件之一，适合点名后坐力控制的单子。改枪单只在符合条件的服务订单里占 50%。'
    source: '据 ModOrders.cs:105-143、ModOrders.cs:175-181'
  - type: 'slot'
    text: '枪管槽只有一件的位置：它和消音器、其他枪口装置互斥，一把枪只能选一件。同清单上的 gse_a100 在后坐力和人机工效上都更好（后坐力 +33% 对 +28%，人机工效 −3% 对 −7%），代价是贵 10 信用点；gse_a089 胜在便宜（据 Catalog.cs:199、Catalog.cs:206）。'
    source: '据 Mounting.cs:56-70、Items.cs:206-211、Catalog.cs:199'
sources:
  - source: '林肯军火行 T2 配件'
    detail: '好感度到 Lv.1 后上架，属第二档（T2）；每种每天 3 件，到店与电话 3955 共用当日库存。价值 45，售价按难度是 45、52、59、66 信用点（据 LincolnGoods.cs:63-84、LincolnGoods.cs:176-185、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:487）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，从《枪械目录》第 3 章的配件里抽，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:37-51、BlindBoxes.cs:226-276、Books/gse_manual_zh.json:419-421）。'
related:
  - 'gse_w012'
  - 'gse_a092'
  - 'gse_a100'
  - 'gse_a012'
  - 'gse_a074'
notes: '六项属性依次为火力、风格、可靠性、后坐力控制、人机工效、精准度；本件只动风格、后坐力控制与人机工效，占枪管槽。说明框里的“减小后坐力和枪口焰”来自枪口装置这一类别的通用描述（据 Catalog.cs:862）。'
---
