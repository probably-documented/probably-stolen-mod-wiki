---
item_id: 'gse_a078'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的导轨槽：给风格 +4%、精准度 +13%，固定加成 +1、+4。允许清单 37 把：本 mod 的二、三档长枪一大片，加游戏原有的 smg、shotgun。成色良好时把 gse_w040 的精准度从 71 提到 84、风格从 64 提到 67。'
    source: '据 Catalog.cs:192、Fittings.cs:418-427、Items.cs:205-206、Items.cs:235-238'
  - type: 'order'
    text: '改枪单三档枪要求 12 点：在 gse_w040 上单件精准度加 13 点，刚好过线；在 gse_w036 上正好 12 点。风格只加 3 点，够不上一档的 8 点。'
    source: '据 ModOrders.cs:105-147'
  - type: 'limit'
    text: '它标成机械瞄具，但占的是导轨槽，所以和瞄准镜、红点镜互斥：装上它就装不了光学瞄具，游戏里不会出现光学镜加后备准星的组合。'
    source: '据 Catalog.cs:192、Mounting.cs:56-80'
sources:
  - source: '林肯军火行 T1 配件'
    detail: '好感度 Lv.0 就有，属第一档（T1）；每种每天 3 件，到店与电话 3955 共用当日库存；轻松 25、普通 29、困难 33、赤字连连 37 信用点（据 LincolnGoods.cs:65-70、LincolnGoods.cs:176-184、Books/gse_manual_zh.json:476、Books/gse_manual_zh.json:479、Books/gse_manual_zh.json:487）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，取自《枪械目录》第 3 章的 72 件配件，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:19-52、BlindBoxes.cs:226-276）。'
related:
  - 'gse_w040'
  - 'gse_w036'
  - 'gse_a056'
  - 'gse_a067'
  - 'gse_a005'
notes: '六项属性依次为火力、风格、可靠性、后坐力控制、人机工效、精准度；本件只动风格与精准度，占导轨槽。25 信用点是导轨件里最便宜的，属性也是最低的；同属机械瞄具的 a056 折叠后备照门是 +5%/+10%、20 信用点，同样占导轨。两者共用同一个导轨槽，只能装一件（据 Catalog.cs:176、192、Mounts.cs:1964-2000）。'
---
