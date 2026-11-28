---
item_id: 'gse_a075'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的导轨槽：给风格 +21%、精准度 +26%，固定加成 +6、+8。允许清单 53 把，和 a067 完全相同：本 mod 的三档长枪、二档冲锋枪与霰弹枪，加游戏原有的 smg、shotgun。成色良好时把 gse_w141 的风格从 94 提到 119、精准度从 73 提到 99。'
    source: '据 Catalog.cs:190、Fittings.cs:402-407、Items.cs:205-206、Items.cs:235-238'
  - type: 'order'
    text: '改枪单三档枪要求 12 点：在 gse_w141 上单件风格加 25 点、精准度加 26 点，两项都够。'
    source: '据 ModOrders.cs:105-147'
  - type: 'limit'
    text: '同价 65 信用点的红点里，a067 是 +23%/+27%、a096 是 +21%/+27%，都比本件的 +21%/+26% 高，本件在自己的档位里没有数值优势。'
    source: '据 Catalog.cs:185、190、204'
sources:
  - source: '林肯军火行 T3 配件'
    detail: '好感度到 Lv.2 上架，属第三档（T3）；每种每天 3 件，Lv.4 时 T3、T4 翻倍为 6 件；到店与电话 3955 共用当日库存。轻松 65、普通 75、困难 85、赤字连连 95 信用点（据 LincolnGoods.cs:79-82、LincolnGoods.cs:176-184、LincolnGoods.cs:531-537、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:487）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，取自《枪械目录》第 3 章的 72 件配件，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:19-52、BlindBoxes.cs:226-276）。'
related:
  - 'gse_w141'
  - 'gse_w040'
  - 'gse_a067'
  - 'gse_a096'
  - 'gse_a078'
notes: '六项属性依次为火力、风格、可靠性、后坐力控制、人机工效、精准度；本件只动风格与精准度，占导轨槽，1x1 只占一格。它和 a067 同属 T3、同价 65，属性却各低 1 至 2 点，选它等于放弃 a067 的 2 点风格与 1 点精准度，没有别的补偿；唯一的差别是名字与外观（据 Catalog.cs:185、190、Mounts.cs:1883-1922）。'
---
