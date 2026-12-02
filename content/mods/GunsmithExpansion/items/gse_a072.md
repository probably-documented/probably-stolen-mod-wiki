---
item_id: 'gse_a072'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的导轨槽：给风格 +25%、精准度 +51%，固定加成 +8、+15，人机工效 −18%（固定 −5）。允许清单 21 把：本 mod 的精确步枪与反器材步枪之外，还收二档狩猎步枪 gse_w018、w022、w090、w109、w138，全威力步枪 w002、w079、w117，以及三档精确步枪 w126。成色良好时把 gse_w105 的精准度从 91 提到 152、风格从 62 提到 85，人机工效从 30 降到 19。'
    source: '据 Catalog.cs:187、Fittings.cs:381-387、Items.cs:205-206、Items.cs:235-238'
  - type: 'order'
    text: '改枪单三档枪要求 12 点：在 gse_w105 上单件精准度加 61 点、风格加 23 点，两项都够。'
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
  - 'gse_w001'
  - 'gse_w105'
  - 'gse_w018'
  - 'gse_a061'
  - 'gse_a080'
  - 'gse_a051'
notes: '六项属性依次为火力、风格、可靠性、后坐力控制、人机工效、精准度；本件只动风格、人机工效与精准度，占导轨槽。三件 90 信用点的远距镜里，本件风格最高（25%），精准度居中（51%，a061 是 53%、a080 是 48%），人机代价 −18% 与 a061 相同、比 a080 的 −12% 重；它比 a061 多收 9 把枪，主要是狩猎步枪与全威力步枪。导轨槽一件（据 Catalog.cs:181、187、194、Fittings.cs:381-387、Mounts.cs:1838-1857）。'
---
