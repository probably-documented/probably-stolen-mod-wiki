---
item_id: 'gse_a080'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的导轨槽：给风格 +27%、精准度 +48%，固定加成 +8、+14，人机工效 −12%（固定 −4）。允许清单 21 把，和 a072 相同：精确步枪、反器材步枪，加二档狩猎步枪与三档全威力步枪。成色良好时把 gse_w105 的精准度从 91 提到 148、风格从 62 提到 86，人机工效从 30 降到 22。'
    source: '据 Catalog.cs:194、Fittings.cs:436-441、Items.cs:205-206、Items.cs:235-238'
  - type: 'order'
    text: '改枪单三档枪要求 12 点：在 gse_w105 上单件精准度加 57 点、风格加 24 点，两项都够。'
    source: '据 ModOrders.cs:105-147'
  - type: 'repair'
    text: '修枪顾客每 3 位有 1 位要求「修好之后顺便优化」，配件钱与修理费合计不得超过 150–350 / 250–450 / 400–700 信用点的预算；本件 90 信用点，第一档预算里还剩 60 点给修理费。'
    source: '据 RepairOrders.cs:45-52、RepairOrders.cs:129、RepairOrders.cs:576-581、Requirements.cs:194、Requirements.cs:375'
sources:
  - source: '林肯军火行 T4 配件'
    detail: '好感度到 Lv.3 才上架，属最高档（T4，共 7 种）；每种每天 3 件，Lv.4 时 T3、T4 翻倍为 6 件；到店与电话 3955 共用当日库存。轻松 90、普通 104、困难 117、赤字连连 131 信用点（据 LincolnGoods.cs:83、LincolnGoods.cs:176-184、LincolnGoods.cs:531-537、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:479、Books/gse_manual_zh.json:487）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，取自《枪械目录》第 3 章的 72 件配件，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:19-52、BlindBoxes.cs:226-276）。'
related:
  - 'gse_w105'
  - 'gse_w001'
  - 'gse_w018'
  - 'gse_a061'
  - 'gse_a072'
  - 'gse_a051'
notes: '六项属性依次为火力、风格、可靠性、后坐力控制、人机工效、精准度；本件只动风格、人机工效与精准度，占导轨槽。三件 90 信用点的远距镜里，本件风格最高（27%）、人机代价最小（−12%），精准度最低（48%）；尺寸 4x1 比 a061、a072 的 3x1 宽一格。导轨槽一件，装了它就装不了红点镜或后备准星（据 Catalog.cs:181、187、194、Mounting.cs:56-80、Mounts.cs:2028-2047）。'
---
