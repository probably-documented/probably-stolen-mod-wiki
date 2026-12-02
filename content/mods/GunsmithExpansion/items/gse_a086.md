---
item_id: 'gse_a086'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的导轨槽：给风格 +20%、精准度 +24%，固定加成 +6、+7（成色良好时把 gse_w003 的风格从 48 提到 63、精准度从 45 提到 62）。允许清单有 80 把枪，是本 mod 里适配面最广的一档，覆盖手枪、冲锋枪、霰弹枪、中间威力步枪等，以及 smg、shotgun、glock_receiver、printed_gun、handmade_pistol、heavy_handmade_pistol；目标枪要开导轨槽。'
    source: '据 Catalog.cs:196、Fittings.cs:455-466、Items.cs:126-134、Items.cs:235-238'
  - type: 'order'
    text: '改枪单顾客会点名一项靠配件能提升的属性，要求提高 8/10/12 点（对应一、二、三档枪）；在 gse_w002 上单件给风格与精准度各 +25，三档枪的 12 点轻松满足；在一档的 gse_w003 上是风格 +15、精准度 +17，也够 8 点。改枪单只在符合条件的服务订单里占 50%。'
    source: '据 ModOrders.cs:105-143、ModOrders.cs:175-181'
  - type: 'slot'
    text: '导轨槽只有一件的位置：装了红点镜就装不了瞄准镜、全息瞄准镜、后备机瞄或镜座，反过来也一样。它的两项加成都是纯收益，不带任何减项，适合只差风格与精准度的单子。'
    source: '据 Mounting.cs:56-70、Items.cs:126-134、Catalog.cs:196'
sources:
  - source: '林肯军火行 T3 配件'
    detail: '好感度到 Lv.2 后上架，属第三档（T3）；每种每天 3 件，到店与电话 3955 共用当日库存，Lv.4 时 T3、T4 每天备货翻倍为 6 件。价值 60，售价按难度是 60、69、78、87 信用点（据 LincolnGoods.cs:63-84、LincolnGoods.cs:176-185、LincolnGoods.cs:528-538、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:487）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，从《枪械目录》第 3 章的配件里抽，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:37-51、BlindBoxes.cs:226-276、Books/gse_manual_zh.json:419-421）。'
related:
  - 'gse_w003'
  - 'gse_w002'
  - 'gse_a096'
  - 'gse_a097'
notes: '名字叫手枪红点镜，但允许清单是 80 把枪，长枪与霰弹枪也能装（据 Fittings.cs:455-466）。三件“手枪红点镜”里它居中：gse_a097 便宜 5 点但风格低 3%、精准度低 1%，gse_a096 贵 5 点且风格高 1%、精准度高 3%（据 Catalog.cs:196、Catalog.cs:204-205）。'
---
