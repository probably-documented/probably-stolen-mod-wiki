---
item_id: 'gse_a103'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的下挂槽：给风格 +22%、人机工效 +20%，固定加成 +7、+6（成色良好时把 gse_w003 的风格从 48 提到 65、人机工效从 40 提到 54；在 gse_w001 上则是风格 90 到 116、人机工效 1 到 7）。允许清单有 53 把枪，覆盖本 mod 的手枪、中间威力步枪、精确步枪、冲锋枪、霰弹枪、机枪与手枪口径卡宾，另加游戏原有的 smg、glock_receiver、printed_gun、handmade_pistol、heavy_handmade_pistol；目标枪要开下挂槽。'
    source: '据 Catalog.cs:208、Fittings.cs:580-591、Items.cs:152-158、Items.cs:235-238'
  - type: 'order'
    text: '改枪单顾客会点名一项靠配件能提升的属性，要求提高 8/10/12 点（对应一、二、三档枪）；在 gse_w003 上单件给风格 +17、人机工效 +14，一档枪的 8 点两项都够；在三档的 gse_w001 上风格 +26 够 12 点，人机工效只 +6，不够。改枪单只在符合条件的服务订单里占 50%。'
    source: '据 ModOrders.cs:105-143、ModOrders.cs:175-181'
  - type: 'slot'
    text: '下挂槽只有一件的位置：和 gse_a088、gse_a090、gse_a093 三件战术灯以及前握把、两脚架互斥。它是四件战术灯里最贵的（65 信用点），风格 +22% 最高，人机工效 +20% 与 gse_a088 并列第二，低于 gse_a093 的 +23%；名字上就写着灯与激光两样东西合一。'
    source: '据 Mounting.cs:56-70、Items.cs:152-158、Catalog.cs:208'
sources:
  - source: '林肯军火行 T3 配件'
    detail: '好感度到 Lv.2 后上架，属第三档（T3）；每种每天 3 件，到店与电话 3955 共用当日库存，Lv.4 时 T3、T4 每天备货翻倍为 6 件。价值 65，售价按难度是 65、75、85、95 信用点（据 LincolnGoods.cs:63-84、LincolnGoods.cs:176-185、LincolnGoods.cs:528-538、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:487）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，从《枪械目录》第 3 章的配件里抽，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:37-51、BlindBoxes.cs:226-276、Books/gse_manual_zh.json:419-421）。'
related:
  - 'gse_w003'
  - 'gse_w001'
  - 'gse_a088'
  - 'gse_a090'
  - 'gse_a093'
notes: '六项属性依次为火力、风格、可靠性、后坐力控制、人机工效、精准度；本件只动风格与人机工效，占下挂槽。说明框里的“照明或指示目标”来自战术灯与激光这一类别的通用描述（据 Catalog.cs:874）。'
---
