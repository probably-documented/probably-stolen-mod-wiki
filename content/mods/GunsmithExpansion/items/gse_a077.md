---
item_id: 'gse_a077'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的枪托槽：给风格 +18%、后坐力控制 +47%，固定加成 +5、+14，人机工效 −30%（固定 −9）。允许清单 8 把：gse_w025、w036、w038、w059、w063、w110、w111 与游戏原有的 smg。成色良好时把 gse_w036 的后坐力控制从 43 提到 77、风格从 62 提到 78，人机工效从 58 降到 31。'
    source: '据 Catalog.cs:191、Fittings.cs:414-415、Items.cs:217-218、Items.cs:235-238'
  - type: 'order'
    text: '改枪单三档枪要求 12 点：在 gse_w036 上单件后坐力控制加 34 点、风格加 16 点，两项都够。'
    source: '据 ModOrders.cs:105-147'
  - type: 'repair'
    text: '修枪顾客每 3 位有 1 位要求「修好之后顺便优化」；本件 35 信用点，是枪托里最便宜的一档，任何一档预算都留得下。'
    source: '据 RepairOrders.cs:45-52、RepairOrders.cs:129、RepairOrders.cs:576-581、Requirements.cs:194、Requirements.cs:375'
sources:
  - source: '林肯军火行 T1 配件'
    detail: '好感度 Lv.0 就有，属第一档（T1）；每种每天 3 件，到店与电话 3955 共用当日库存；轻松 35、普通 41、困难 46、赤字连连 51 信用点（据 LincolnGoods.cs:65-70、LincolnGoods.cs:176-184、Books/gse_manual_zh.json:476、Books/gse_manual_zh.json:479、Books/gse_manual_zh.json:487）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，取自《枪械目录》第 3 章的 72 件配件，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:19-52、BlindBoxes.cs:226-276）。'
related:
  - 'gse_w036'
  - 'gse_w025'
  - 'gse_w038'
  - 'gse_w059'
  - 'gse_a052'
  - 'gse_a058'
notes: '六项属性依次为火力、风格、可靠性、后坐力控制、人机工效、精准度；本件只动风格、后坐力控制与人机工效，占枪托槽。名字叫手枪支撑托，但允许清单里没有一把手枪：手枪没有枪托槽，本件实际装的是冲锋枪、手枪口径卡宾与中间威力步枪。它是 T1 里最便宜的枪托之一，后坐力 47% 略低于同价的 a052（49%）与 a058（50%），风格 18% 居中（据 Catalog.cs:191、Items.cs:124-131、Fittings.cs:414-415、Mounts.cs:1924-1963）。'
---
