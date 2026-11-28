---
item_id: 'gse_a082'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的枪管槽（消音器位置）：给风格 +27%、后坐力控制 +15%，人机工效 −7%，固定加成 +8、+5、−2（成色良好时把 gse_w003 的风格从 48 提到 68、后坐力控制从 41 提到 52，人机工效从 40 降到 35）。允许清单有 35 把枪，以本 mod 的手枪、冲锋枪与手枪口径卡宾为主，另加两把小口径步枪和游戏原有的 smg、glock_receiver、printed_gun、handmade_pistol、heavy_handmade_pistol；目标枪要开枪管槽。'
    source: '据 Catalog.cs:195、Fittings.cs:445-452、Items.cs:136-142、Items.cs:235-238'
  - type: 'order'
    text: '改枪单顾客会点名一项靠配件能提升的属性，要求提高 8/10/12 点（对应一、二、三档枪）；在 gse_w003 上单件给风格 +20、后坐力控制 +11，一档枪的 8 点两项都够；换成二档的 gse_w013，风格 +30、后坐力控制 +20，10 点也够。改枪单只在符合条件的服务订单里占 50%。'
    source: '据 ModOrders.cs:105-143、ModOrders.cs:175-181'
  - type: 'slot'
    text: '枪管槽只有一件的位置：数据里的槽位是 barrel_suppressor，装配时和 barrel 一起映射到枪管槽，所以装了这件就装不了枪口装置（gse_a089、gse_a092、gse_a100 这一类），反过来也一样。它的好处在后坐力控制，代价是人机工效下降。'
    source: '据 Mounting.cs:56-70、Items.cs:206-214、Catalog.cs:195'
sources:
  - source: '林肯军火行 T2 配件'
    detail: '好感度到 Lv.1 后上架，属第二档（T2）；每种每天 3 件，到店与电话 3955 共用当日库存。价值 55，售价按难度是 55、64、72、80 信用点（据 LincolnGoods.cs:63-84、LincolnGoods.cs:176-185、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:487）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，从《枪械目录》第 3 章的配件里抽，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:37-51、BlindBoxes.cs:226-276、Books/gse_manual_zh.json:419-421）。'
related:
  - 'gse_w003'
  - 'gse_w013'
  - 'gse_a012'
  - 'gse_a089'
notes: '六项属性依次为火力、风格、可靠性、后坐力控制、人机工效、精准度；本件只动风格、后坐力控制与人机工效，占枪管槽。说明框里的“降低枪声，略微增加长度”来自消音器这一类别的通用描述（据 Catalog.cs:858）。'
---
