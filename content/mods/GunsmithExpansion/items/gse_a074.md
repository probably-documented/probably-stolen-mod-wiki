---
item_id: 'gse_a074'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的枪管槽：给风格 +9%、后坐力控制 +33%，固定加成 +3、+10，人机工效 −6%（固定 −2）。允许清单 17 把，全部是 5.56 口径的中间威力步枪与 gse_w054、w063、w111 这类同口径长枪。成色良好时把 gse_w040 的后坐力控制从 45 提到 69、风格从 64 提到 72，人机工效从 58 降到 52。'
    source: '据 Catalog.cs:189、Fittings.cs:394-399、Items.cs:208-209、Items.cs:235-238'
  - type: 'order'
    text: '改枪单三档枪要求 12 点：在 gse_w040 上单件后坐力控制加 24 点，够；风格只加 8 点，不够。'
    source: '据 ModOrders.cs:105-147'
  - type: 'limit'
    text: '枪管槽与消音器共用：装上补偿器就不能同时装消音器或制退器（a008、a009、a089、a100 都在同一槽），而且本件只认 17 把 5.56 枪。'
    source: '据 Mounting.cs:64-70、Fittings.cs:394-399'
sources:
  - source: '林肯军火行 T2 配件'
    detail: '好感度到 Lv.1 上架，属第二档（T2）；每种每天 3 件，到店与电话 3955 共用当日库存；轻松 50、普通 58、困难 65、赤字连连 73 信用点（据 LincolnGoods.cs:72-77、LincolnGoods.cs:176-184、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:487）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，取自《枪械目录》第 3 章的 72 件配件，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:19-52、BlindBoxes.cs:226-276）。'
related:
  - 'gse_w040'
  - 'gse_w036'
  - 'gse_w012'
  - 'gse_a008'
  - 'gse_a100'
notes: '六项属性依次为火力、风格、可靠性、后坐力控制、人机工效、精准度；本件只动风格、后坐力控制与人机工效，占枪管槽。后坐力控制 +33% 是枪口装置里的最高值之一：a100 星芒消焰器也是 33%、只掉 3 点人机工效、正好装同样这 17 把 5.56 枪，但贵 5 信用点；本件的优势只在 50 信用点与 2x1 尺寸。w036、w040、w048、w054、w056 等有几把枪用专门的挂点变体 gse_a074_view_long_k3_t1（据 Catalog.cs:189、206、Mounts.cs:1859-1881、Mounts.cs:3196-3200）。'
---
