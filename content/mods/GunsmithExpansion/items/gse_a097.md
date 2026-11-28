---
item_id: 'gse_a097'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的导轨槽：给风格 +17%、精准度 +23%，固定加成 +5、+7（成色良好时把 gse_w003 的风格从 48 提到 61、精准度从 45 提到 62）。允许清单有 80 把枪，覆盖本 mod 大部分手枪、冲锋枪、霰弹枪与步枪，以及 smg、shotgun、glock_receiver、printed_gun、handmade_pistol、heavy_handmade_pistol；目标枪要开导轨槽。'
    source: '据 Catalog.cs:205、Fittings.cs:547-559、Items.cs:126-134、Items.cs:235-238'
  - type: 'order'
    text: '改枪单顾客会点名一项靠配件能提升的属性，要求提高 8/10/12 点（对应一、二、三档枪）；在 gse_w003 上单件给风格 +13、精准度 +17，一档枪的 8 点两项都够；在 gse_w002 上是风格 +21、精准度 +24，三档的 12 点也够。改枪单只在符合条件的服务订单里占 50%。'
    source: '据 ModOrders.cs:105-143、ModOrders.cs:175-181'
  - type: 'slot'
    text: '导轨槽只有一件的位置：和三件手枪红点镜中的另外两件（gse_a086、gse_a096）以及瞄准镜、全息瞄准镜、机瞄、镜座互斥。它是三件里最便宜的（55 信用点），比 gse_a086 少 3% 风格与 1% 精准度，比 gse_a096 少 4% 与 4%，适合预算紧的改枪单。'
    source: '据 Mounting.cs:56-70、Items.cs:126-134、Catalog.cs:205'
sources:
  - source: '林肯军火行 T2 配件'
    detail: '好感度到 Lv.1 后上架，属第二档（T2）；每种每天 3 件，到店与电话 3955 共用当日库存。价值 55，售价按难度是 55、64、72、80 信用点（据 LincolnGoods.cs:63-84、LincolnGoods.cs:176-185、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:487）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，从《枪械目录》第 3 章的配件里抽，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:37-51、BlindBoxes.cs:226-276、Books/gse_manual_zh.json:419-421）。'
related:
  - 'gse_w003'
  - 'gse_w002'
  - 'gse_a086'
  - 'gse_a096'
notes: '六项属性依次为火力、风格、可靠性、后坐力控制、人机工效、精准度；本件只动风格与精准度，占导轨槽。名字叫手枪红点镜，允许清单却是 80 把枪（据 Fittings.cs:547-559）。三件手枪红点镜里只有它是第二档，其余两件是第三档（据 LincolnGoods.cs:63-84）。'
---
