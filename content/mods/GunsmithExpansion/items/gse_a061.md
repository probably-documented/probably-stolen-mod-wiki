---
item_id: 'gse_a061'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的导轨槽：给风格 +23%、精准度 +53%，固定加成 +7、+16，人机工效 −18%（固定 −5）。允许清单只有 12 把枪，全是精确步枪与两把反器材步枪（gse_w001、w007、w017、w028、w042、w097、w099、w105、w108、w124、w127、w131），不含狩猎步枪。成色良好时把 gse_w105 的精准度从 91 提到 155、风格从 62 提到 83，人机工效从 30 降到 19。'
    source: '据 Catalog.cs:181、Fittings.cs:341-346、Items.cs:227-230、Items.cs:235-238'
  - type: 'order'
    text: '改枪单顾客会点名一项靠配件能提升的属性，三档枪要求提高 12 点；在 gse_w105 上单件把精准度加 64 点、风格加 21 点，够最高一档。改枪单只占符合条件服务订单的 50%，且目标枪必须有导轨槽。'
    source: '据 ModOrders.cs:17、ModOrders.cs:105-147、ModOrders.cs:175-181'
  - type: 'repair'
    text: '修枪顾客每 3 位有 1 位要求「修好之后顺便优化」，配件钱与修理费一起压进 150–350 / 250–450 / 400–700 信用点的预算；本件 90 信用点，装在最便宜的一档预算里也还剩 60 点给修理费。'
    source: '据 RepairOrders.cs:45-52、RepairOrders.cs:129、RepairOrders.cs:576-581、Requirements.cs:194、Requirements.cs:375'
sources:
  - source: '林肯军火行 T4 配件'
    detail: '好感度到 Lv.3 才上架，属四档里的最高档（T4，共 7 种）；每种每天 3 件，Lv.4 时 T3、T4 翻倍为 6 件；到店与电话 3955 共用当日库存。轻松 90、普通 104、困难 117、赤字连连 131 信用点（据 LincolnGoods.cs:83、LincolnGoods.cs:176-184、LincolnGoods.cs:531-537、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:479、Books/gse_manual_zh.json:487）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，取自《枪械目录》第 3 章的 72 件配件，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:19-52、BlindBoxes.cs:226-276）。'
related:
  - 'gse_w105'
  - 'gse_w001'
  - 'gse_w097'
  - 'gse_a072'
  - 'gse_a080'
  - 'gse_a051'
notes: '六项属性依次为火力、风格、可靠性、后坐力控制、人机工效、精准度；本件只动风格、人机工效与精准度，占导轨槽。精准度 +53% 是 72 件配件里最高的一档，代价是 −18% 人机工效，在“冰原”这种本来只有 1 点人机工效的枪上会掉到 −5。导轨槽只有一件的位置，装了瞄准镜就装不了红点镜或后备准星；装上后本 mod 的长枪会按挂点画出镜体（据 Catalog.cs:181、Mounting.cs:56-80、Mounts.cs:1684-1706）。'
---
