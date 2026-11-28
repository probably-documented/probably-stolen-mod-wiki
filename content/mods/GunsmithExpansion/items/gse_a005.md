---
item_id: 'gse_a005'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的导轨槽：给风格 +22%、精准度 +23%，固定加成各 +7（成色良好时把 gse_w141 的精准度从 73 提到 96，风格从 94 提到 121）。允许清单里有 80 把枪，包括本 mod 各类长枪与手枪，以及游戏原有的 smg、shotgun、glock_receiver、printed_gun、handmade_pistol 与 heavy_handmade_pistol；目标枪要开导轨槽，装上去的瞬间按基础值重算属性。'
    source: '据 Catalog.cs:140、Fittings.cs:10-21、Items.cs:126-134、Items.cs:235-238'
  - type: 'order'
    text: '改枪单顾客会点名一项靠配件能提升的属性，要求提高 8/10/12 点（对应一、二、三档枪）；这件单件就能在 gse_w141 上把风格加 27 点、精准度加 23 点，够得上最高一档的 12 点。改枪单只在符合条件的服务订单里占 50%。'
    source: '据 ModOrders.cs:17、ModOrders.cs:107-143、ModOrders.cs:175-181'
sources:
  - source: '林肯军火行 T3 配件'
    detail: '好感度到 Lv.2 后上架，是四档配件里的第三档（T3）；每种每天 3 件，到店与电话 3955 共用当日库存，Lv.4 时 T3、T4 每天备货翻倍为 6 件（据 LincolnGoods.cs:63-104、LincolnGoods.cs:181-184、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:479）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，取自《枪械目录》第 3 章的全部配件，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:19-52、Books/gse_manual_zh.json:419-421）。'
related:
  - 'gse_w141'
  - 'gse_a006'
  - 'gse_a007'
  - 'gse_a031'
notes: '六项属性依次为火力、风格、可靠性、后坐力控制、人机工效、精准度；本件只动风格与精准度，占导轨槽。导轨与枪管是两个槽，所以能和消音器或制退器同时装，但导轨槽只有一件的位置，装了红点镜就装不了瞄准镜（据 Catalog.cs:140、Mounting.cs:47-70）。'
---
