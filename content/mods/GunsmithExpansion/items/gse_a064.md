---
item_id: 'gse_a064'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的枪托槽：给风格 +17%、后坐力控制 +52%，固定加成 +5、+16，人机工效 −30%（固定 −9）；允许清单只有 6 把，全是三档长枪（gse_w036、w040、w056、w105、w110、w131）。成色良好时把 gse_w040 的后坐力控制从 45 提到 84、风格从 64 提到 79，人机工效从 58 降到 31。'
    source: '据 Catalog.cs:183、Fittings.cs:353-354、Items.cs:217-218、Items.cs:235-238'
  - type: 'order'
    text: '改枪单三档枪要求提高 12 点：在 gse_w040 上单件把后坐力控制加 39 点、风格加 15 点，两项都够。'
    source: '据 ModOrders.cs:105-147'
  - type: 'repair'
    text: '修枪顾客每 3 位有 1 位要求「修好之后顺便优化」，配件钱与修理费合计不得超过 150–350 / 250–450 / 400–700 信用点的预算；本件 40 信用点，任何一档预算都留得下。'
    source: '据 RepairOrders.cs:45-52、RepairOrders.cs:129、RepairOrders.cs:576-581、Requirements.cs:194、Requirements.cs:375'
sources:
  - source: '林肯军火行 T2 配件'
    detail: '好感度到 Lv.1 上架，属第二档（T2，共 33 种）；每种每天 3 件，到店与电话 3955 共用当日库存；轻松 40、普通 46、困难 52、赤字连连 58 信用点（据 LincolnGoods.cs:72-77、LincolnGoods.cs:176-184、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:479、Books/gse_manual_zh.json:487）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，取自《枪械目录》第 3 章的 72 件配件，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:19-52、BlindBoxes.cs:226-276）。'
related:
  - 'gse_w040'
  - 'gse_w036'
  - 'gse_w056'
  - 'gse_w105'
  - 'gse_a070'
  - 'gse_a077'
notes: '六项属性依次为火力、风格、可靠性、后坐力控制、人机工效、精准度；本件只动风格、后坐力控制与人机工效，占枪托槽。后坐力控制 +52% 是 72 件配件里最高的一档，其次才是伸缩战术枪托、可调精确枪托与通用可调枪托的 50%；代价是 30% 的人机工效扣除。枪托槽只有一件的位置，装了它就不能再装极简枪托或手枪支撑托；装上后这几把长枪会按挂点画出托体（据 Catalog.cs:183、Catalog.cs:150、178、180、Mounting.cs:56-80、Mounts.cs:1715-1739）。'
---
