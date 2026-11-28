---
item_id: 'gse_a063'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的弹匣槽：给火力 +20%、风格 +7%，固定加成 +6、+2，人机工效 −13%（固定 −4）；数据里标着适用口径 7.62，只能装同口径的枪，允许清单只有 gse_w017 与 gse_w105 两把精确步枪。成色良好时把 gse_w105 的火力从 87 提到 110、风格从 62 提到 68，人机工效从 30 降到 22。'
    source: '据 Catalog.cs:182、Fittings.cs:349-350、Items.cs:198-200、Items.cs:220-221、Items.cs:235-238'
  - type: 'order'
    text: '改枪单点名靠配件能提升的属性时，它在 gse_w105 上单件把火力加 23 点，超过三档枪 12 点的要求；风格只加 6 点，够不上一档的 8 点。'
    source: '据 ModOrders.cs:105-147'
  - type: 'limit'
    text: '只能配 7.62：本 mod 的弹匣里 a023 是 .22，a048、a057、a109 与 a079 都是 5.56，7.62 只有本件；762 口径的枪里也只有 gse_w017、gse_w105 开了弹匣槽。'
    source: '据 Catalog.cs:156、169、177、182、193、210、Fittings.cs:349-350'
sources:
  - source: '林肯军火行 T1 配件'
    detail: '好感度 Lv.0 就有，属第一档（T1，共 21 种）；每种每天 3 件，到店与电话 3955 共用当日库存；轻松 25、普通 29、困难 33、赤字连连 37 信用点（据 LincolnGoods.cs:65-70、LincolnGoods.cs:176-184、Books/gse_manual_zh.json:476、Books/gse_manual_zh.json:479、Books/gse_manual_zh.json:487）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，取自《枪械目录》第 3 章的 72 件配件，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:19-52、BlindBoxes.cs:226-276）。'
related:
  - 'gse_w017'
  - 'gse_w105'
  - 'gse_a079'
  - 'gse_a057'
  - 'gse_a048'
notes: '六项属性依次为火力、风格、可靠性、后坐力控制、人机工效、精准度；本件只动火力、风格与人机工效，占弹匣槽。它是本 mod 六件弹匣里火力居中偏下的一件（20%），低于 a057、a079 的 27% 与 a109 的 32%；好处是只掉 13% 人机工效（a057 与 a109 都掉 22%）。数据只带六项属性与口径，反编译代码看到的是 InitGunModMagazine 加六项属性，没有单独的容量参数，所以“精确步枪弹匣”的装弹量以游戏内为准（据 Catalog.cs:182、Items.cs:220-221、Mounts.cs:1707-1714）。'
---
