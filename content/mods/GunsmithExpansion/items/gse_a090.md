---
item_id: 'gse_a090'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的下挂槽：给风格 +20%、人机工效 +17%，固定加成 +6、+5（成色良好时把 gse_w001 的风格从 90 提到 114、人机工效从 1 提到 6；换 gse_w012 则是风格从 77 提到 98、人机工效从 25 提到 34）。允许清单有 34 把枪，全是长枪：8 把精确步枪、10 把中间威力步枪，另有冲锋枪、霰弹枪与机枪，没有手枪；目标枪要开下挂槽。'
    source: '据 Catalog.cs:200、Fittings.cs:493-501、Items.cs:152-158、Items.cs:235-238'
  - type: 'order'
    text: '改枪单顾客会点名一项靠配件能提升的属性，要求提高 8/10/12 点（对应一、二、三档枪）；在 gse_w012 上单件给风格 +21、人机工效 +9，风格够三档的 12 点，人机工效差 3 点；在 gse_w001 上风格 +24 够，人机工效只 +5。改枪单只在符合条件的服务订单里占 50%。'
    source: '据 ModOrders.cs:105-143、ModOrders.cs:175-181'
  - type: 'slot'
    text: '下挂槽只有一件的位置：和 gse_a088、gse_a093、gse_a103 三件战术灯，以及前握把、两脚架争同一个位置。它是同批战术灯里唯一的第二档、也是唯一不带手枪的，价格最低；要装手枪战术灯就得看 gse_a088 或 gse_a093。'
    source: '据 Mounting.cs:56-70、Items.cs:152-158、Catalog.cs:200'
sources:
  - source: '林肯军火行 T2 配件'
    detail: '好感度到 Lv.1 后上架，属第二档（T2）；每种每天 3 件，到店与电话 3955 共用当日库存。价值 55，售价按难度是 55、64、72、80 信用点（据 LincolnGoods.cs:63-84、LincolnGoods.cs:176-185、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:487）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，从《枪械目录》第 3 章的配件里抽，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:37-51、BlindBoxes.cs:226-276、Books/gse_manual_zh.json:419-421）。'
related:
  - 'gse_w001'
  - 'gse_w012'
  - 'gse_a088'
  - 'gse_a093'
  - 'gse_a103'
notes: '六项属性依次为火力、风格、可靠性、后坐力控制、人机工效、精准度；本件只动风格与人机工效，占下挂槽。三件手枪战术灯（gse_a088、gse_a093、gse_a103）的允许清单都是 53 把，它只有 34 把且不含手枪，这是它便宜 5 到 10 点的主要原因（据 Catalog.cs:198-208、Fittings.cs:473-591）。'
---
