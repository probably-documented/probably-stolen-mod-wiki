---
item_id: 'gse_a017'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的特殊槽（护木类）：给风格 +21%、人机工效 +13%、精准度 +5%，固定加成 +6、+4、+2（成色良好时把 gse_w040 的人机工效从 58 提到 69，风格从 64 提到 83，精准度从 71 提到 76）。允许清单只有 gse_w040 一把枪，它正好有 6 个槽位、含特殊槽；特殊槽配件装上后不画在枪上。'
    source: '据 Catalog.cs:151、Fittings.cs:118-120、Items.cs:165-175、Items.cs:223-225、Items.cs:235-238'
  - type: 'order'
    text: '改枪单顾客会点名一项靠配件能提升的属性，要求提高 8/10/12 点（对应一、二、三档枪）；gse_w040 是三档枪、要 12 点，它单件给人机工效 +11 差 1 点，要靠别的特殊槽配件（如 gse_a021 长护木）补齐，风格 +19 则够。改枪单只在符合条件的服务订单里占 50%。'
    source: '据 ModOrders.cs:17、ModOrders.cs:107-143、ModOrders.cs:175-181'
sources:
  - source: '林肯军火行 T3 配件'
    detail: '好感度到 Lv.2 后上架，属第三档（T3）；每种每天 3 件，到店与电话 3955 共用当日库存，Lv.4 时 T3、T4 每天备货翻倍为 6 件（据 LincolnGoods.cs:63-104、LincolnGoods.cs:181-184、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:479）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，取自《枪械目录》第 3 章的全部配件，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:19-52、Books/gse_manual_zh.json:419-421）。'
related:
  - 'gse_w040'
  - 'gse_a021'
  - 'gse_a027'
  - 'gse_a049'
notes: '全 mod 里只有 7 件配件的允许清单窄到 1 把枪，其中 5 件护木（gse_a017、gse_a021、gse_a027、gse_a049、gse_a087）都只适配 gse_w040，所以它基本是给 gse_w040 专用的。护木类走特殊槽，不占导轨或枪管，也不会画到枪的贴图上（据 Fittings.cs:118-120、Items.cs:223-225、Books/gse_manual_zh.json:194-195）。'
---
