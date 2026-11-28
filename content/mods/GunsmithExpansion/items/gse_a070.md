---
item_id: 'gse_a070'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的枪托槽：给风格 +19%、后坐力控制 +48%，固定加成 +6、+14，人机工效 −29%（固定 −9）。允许清单 15 把：二档的 gse_w015、w025、w038、w059、w065、w082、w093，三档的 gse_w036、w040、w047、w056、w105、w110、w131，以及游戏原有的 smg。成色良好时把 gse_w040 的后坐力控制从 45 提到 80、风格从 64 提到 82，人机工效从 58 降到 32。'
    source: '据 Catalog.cs:186、Fittings.cs:373-378、Items.cs:217-218、Items.cs:235-238'
  - type: 'order'
    text: '改枪单三档枪要求 12 点：在 gse_w040 上单件后坐力控制加 35 点、风格加 18 点，两项都够。'
    source: '据 ModOrders.cs:105-147'
  - type: 'limit'
    text: '枪托槽一件，和伸缩战术枪托、可调精确枪托、底盘后托争同一个位置；本件同时是少数能装到游戏原有 smg 上的枪托之一（a077 也能）。'
    source: '据 Mounting.cs:56-80、Fittings.cs:373-378'
sources:
  - source: '林肯军火行 T2 配件'
    detail: '好感度到 Lv.1 上架，属第二档（T2）；每种每天 3 件，到店与电话 3955 共用当日库存；轻松 40、普通 46、困难 52、赤字连连 58 信用点（据 LincolnGoods.cs:72-77、LincolnGoods.cs:176-184、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:479、Books/gse_manual_zh.json:487）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，取自《枪械目录》第 3 章的 72 件配件，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:19-52、BlindBoxes.cs:226-276）。'
related:
  - 'gse_w040'
  - 'gse_w036'
  - 'gse_w015'
  - 'gse_w093'
  - 'gse_a064'
  - 'gse_a077'
notes: '六项属性依次为火力、风格、可靠性、后坐力控制、人机工效、精准度；本件只动风格、后坐力控制与人机工效，占枪托槽。几件 40 信用点的枪托里，本件后坐力控制 48% 最低（a059 是 49%，a016、a060 是 50%，a064 是 52%），但人机工效只掉 29%，比 a016、a060、a064 的 30% 与 a059 的 31% 都轻，是同类里最省手感的一件。装上后这些长枪会按挂点画出托体（据 Catalog.cs:183、186、Mounting.cs:56-80、Mounts.cs:1780-1837）。'
---
