---
item_id: 'gse_a079'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的弹匣槽：给火力 +27%、风格 +10%，固定加成 +8、+3，人机工效 −14%（固定 −4）；数据里标着适用口径 5.56，只能装同口径的 12 把枪（gse_w012、w036、w040、w048、w051、w056、w070、w075、w080、w110、w113、w116）。成色良好时把 gse_w040 的火力从 68 提到 94、风格从 64 提到 73，人机工效从 58 降到 45。'
    source: '据 Catalog.cs:193、Fittings.cs:428-435、Items.cs:198-200、Items.cs:220-221、Items.cs:235-238'
  - type: 'order'
    text: '改枪单三档枪要求 12 点：在 gse_w040 上单件火力加 26 点，够；风格只加 9 点，不够。'
    source: '据 ModOrders.cs:105-147'
  - type: 'limit'
    text: '占 1x3 格，比 1x2 的 60 发弹鼓 a057 长一格；火力同为 27%，人机代价 −14% 比 a057 的 −22% 轻，风格少 3 点；更贵的 a109（40 信用点）火力 32%、人机代价 −22%。'
    source: '据 Catalog.cs:177、193、210'
sources:
  - source: '林肯军火行 T1 配件'
    detail: '好感度 Lv.0 就有，属第一档（T1）；每种每天 3 件，到店与电话 3955 共用当日库存；轻松 35、普通 41、困难 46、赤字连连 51 信用点（据 LincolnGoods.cs:65-70、LincolnGoods.cs:176-184、Books/gse_manual_zh.json:476、Books/gse_manual_zh.json:479、Books/gse_manual_zh.json:487）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，取自《枪械目录》第 3 章的 72 件配件，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:19-52、BlindBoxes.cs:226-276）。'
related:
  - 'gse_w040'
  - 'gse_w036'
  - 'gse_w012'
  - 'gse_a057'
  - 'gse_a109'
  - 'gse_a063'
notes: '六项属性依次为火力、风格、可靠性、后坐力控制、人机工效、精准度；本件只动火力、风格与人机工效，占弹匣槽。它是 5.56 大容量弹匣里人机代价最轻的一件（−14%；同为 60 发的 a057 与 50 发的 a109 都掉 22%），a048 只掉 8% 但火力只有 17%；代价是比 a057 多占一格。数据只带六项属性与口径，反编译代码看到的是 InitGunModMagazine 加六项属性，没有单独的容量参数，所以“60 发”只出现在名字里，具体弹量以游戏内为准（据 Catalog.cs:193、Items.cs:220-221、Mounts.cs:2001-2027）。'
---
