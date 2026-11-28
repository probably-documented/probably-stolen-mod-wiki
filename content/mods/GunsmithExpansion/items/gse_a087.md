---
item_id: 'gse_a087'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的特殊槽：给风格 +22%、人机工效 +9%、精准度 +7%，固定加成 +7、+3、+2（成色良好时把 gse_w040 的风格从 64 提到 85、人机工效从 58 提到 66、精准度从 71 提到 77）。允许清单只有 gse_w040 一把枪，是整批配件里适配面最窄的几件之一；特殊槽不需要导轨、枪管或下挂槽。'
    source: '据 Catalog.cs:197、Fittings.cs:469-471、Items.cs:160-169、Items.cs:235-238'
  - type: 'order'
    text: '改枪单顾客会点名一项靠配件能提升的属性，要求提高 8/10/12 点（对应一、二、三档枪）；在 gse_w040 这把三档枪上，单件只把风格加 21 点，够 12 点；人机工效只加 8 点、精准度只加 6 点，都够不着一档的 8 点与三档的 12 点，要靠别的配件补。改枪单只在符合条件的服务订单里占 50%。'
    source: '据 ModOrders.cs:105-143、ModOrders.cs:175-181'
  - type: 'slot'
    text: '特殊槽按枪的档位分配：长枪 3 个、手枪 2 个、只有 special 标记的枪 1 个，gse_w040 是长枪，另有 3 个特殊槽可放。护木与握把这两类都吃特殊槽，短护木 gse_a017、长护木 gse_a021、导轨护木 gse_a027、镂空护木 gse_a049 与手枪握把 gse_a018、人体工学握把 gse_a033、底盘握把 gse_a065 都能装到 gse_w040 上，彼此争的是同一批位置。'
    source: '据 Items.cs:64-81、Items.cs:160-169、Fittings.cs:469-471、Fittings.cs:118-124、Fittings.cs:139-141、Fittings.cs:157-159、Fittings.cs:193-195、Fittings.cs:259-261、Fittings.cs:357-359'
sources:
  - source: '林肯军火行 T3 配件'
    detail: '好感度到 Lv.2 后上架，属第三档（T3）；每种每天 3 件，到店与电话 3955 共用当日库存，Lv.4 时 T3、T4 每天备货翻倍为 6 件。价值 65，售价按难度是 65、75、85、95 信用点（据 LincolnGoods.cs:63-84、LincolnGoods.cs:176-185、LincolnGoods.cs:528-538、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:487）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，从《枪械目录》第 3 章的配件里抽，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:37-51、BlindBoxes.cs:226-276、Books/gse_manual_zh.json:419-421）。'
related:
  - 'gse_w040'
  - 'gse_a017'
  - 'gse_a021'
  - 'gse_a049'
  - 'gse_a018'
notes: '六项属性依次为火力、风格、可靠性、后坐力控制、人机工效、精准度；本件只动风格、人机工效与精准度。它是护木类别里唯一只认 gse_w040 的一件，与其他护木的加成方向相同（护木都以风格为主），换件时主要看谁给的固定加成更合适（据 Catalog.cs:197、Catalog.cs:890）。'
---
