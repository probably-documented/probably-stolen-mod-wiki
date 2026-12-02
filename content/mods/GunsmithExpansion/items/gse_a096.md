---
item_id: 'gse_a096'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的导轨槽：给风格 +21%、精准度 +27%，固定加成 +6、+8（成色良好时把 gse_w003 的风格从 48 提到 64、精准度从 45 提到 65；在 gse_w002 上则是风格 97 到 123、精准度 78 到 107）。允许清单有 80 把枪，覆盖本 mod 大部分手枪、冲锋枪、霰弹枪与步枪，以及 smg、shotgun、glock_receiver、printed_gun、handmade_pistol、heavy_handmade_pistol；目标枪要开导轨槽。'
    source: '据 Catalog.cs:204、Fittings.cs:533-545、Items.cs:126-134、Items.cs:235-238'
  - type: 'order'
    text: '改枪单顾客会点名一项靠配件能提升的属性，要求提高 8/10/12 点（对应一、二、三档枪）；在 gse_w002 上单件给风格 +26、精准度 +29，三档枪的 12 点两项都远超；在一档的 gse_w003 上是 +16 与 +20。改枪单只在符合条件的服务订单里占 50%。'
    source: '据 ModOrders.cs:105-143、ModOrders.cs:175-181'
  - type: 'slot'
    text: '导轨槽只有一件的位置：和 gse_a086、gse_a097 这三件手枪红点镜彼此互斥，也与瞄准镜、全息瞄准镜、机瞄、镜座互斥。三件里它最贵（65 信用点），但风格与精准度都最高，是不差钱时的首选；要省钱选 gse_a097（55 信用点、17%/23%）。'
    source: '据 Mounting.cs:56-70、Items.cs:126-134、Catalog.cs:204'
sources:
  - source: '林肯军火行 T3 配件'
    detail: '好感度到 Lv.2 后上架，属第三档（T3）；每种每天 3 件，到店与电话 3955 共用当日库存，Lv.4 时 T3、T4 每天备货翻倍为 6 件。价值 65，售价按难度是 65、75、85、95 信用点（据 LincolnGoods.cs:63-84、LincolnGoods.cs:176-185、LincolnGoods.cs:528-538、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:487）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，从《枪械目录》第 3 章的配件里抽，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:37-51、BlindBoxes.cs:226-276、Books/gse_manual_zh.json:419-421）。'
related:
  - 'gse_w003'
  - 'gse_w002'
  - 'gse_a086'
  - 'gse_a097'
notes: '六项属性依次为火力、风格、可靠性、后坐力控制、人机工效、精准度；本件只动风格与精准度，占导轨槽。名字叫手枪红点镜，允许清单却是 80 把枪，长枪与霰弹枪同样能装（据 Fittings.cs:533-545）。'
---
