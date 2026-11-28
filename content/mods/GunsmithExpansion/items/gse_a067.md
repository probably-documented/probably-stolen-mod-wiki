---
item_id: 'gse_a067'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的导轨槽：给风格 +23%、精准度 +27%，固定加成 +7、+8。允许清单有 53 把枪，覆盖本 mod 的三档长枪、二档冲锋枪与霰弹枪，以及游戏原有的 smg 与 shotgun。成色良好时把 gse_w141 的风格从 94 提到 122、精准度从 73 提到 100。'
    source: '据 Catalog.cs:185、Fittings.cs:361-370、Items.cs:205-206、Items.cs:235-238'
  - type: 'order'
    text: '改枪单三档枪要求 12 点：在 gse_w141 上单件风格加 28 点、精准度加 27 点，两项都够。'
    source: '据 ModOrders.cs:105-147'
  - type: 'repair'
    text: '修枪顾客每 3 位有 1 位要求「修好之后顺便优化」；本件 65 信用点，加上修理费（按维修证书 1 至 4 级为 15、30、50、80 信用点）仍能压进 150 起的第一档预算。'
    source: '据 RepairOrders.cs:45-52、RepairOrders.cs:129、RepairOrders.cs:576-581、Requirements.cs:194、Requirements.cs:375、Books/gse_manual_zh.json:185'
sources:
  - source: '林肯军火行 T3 配件'
    detail: '好感度到 Lv.2 上架，属第三档（T3，共 20 种）；每种每天 3 件，Lv.4 时 T3、T4 翻倍为 6 件；到店与电话 3955 共用当日库存。轻松 65、普通 75、困难 85、赤字连连 95 信用点（据 LincolnGoods.cs:79-82、LincolnGoods.cs:176-184、LincolnGoods.cs:531-537、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:487）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，取自《枪械目录》第 3 章的 72 件配件，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:19-52、BlindBoxes.cs:226-276）。'
related:
  - 'gse_w141'
  - 'gse_w040'
  - 'gse_w036'
  - 'gse_a075'
  - 'gse_a078'
  - 'gse_a005'
notes: '六项属性依次为火力、风格、可靠性、后坐力控制、人机工效、精准度；本件只动风格与精准度，占导轨槽，1x1 只占一格。同价同档的 “棱面”1 倍棱镜瞄具只有 +21%/+26%，a096 是 +21%/+27%，本件是 65 信用点红点里数值最高的一件。导轨槽一件，装它就装不了瞄准镜、后备准星或激光（据 Catalog.cs:185、190、204、Mounting.cs:56-80、Mounts.cs:1740-1779）。'
---
