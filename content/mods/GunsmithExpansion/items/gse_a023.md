---
item_id: 'gse_a023'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的弹匣槽：增加装弹量，只装同口径的枪；数据里的口径是 .22，游戏说明框会在描述后追加“适用口径：.22 SR”。允许清单只有 3 个：gse_w023、printed_gun、handmade_pistol；按配件表给火力 +18%、风格 +11%，人机工效 −9%（固定 +5、+3、−3），成色良好时把 gse_w023 的火力从 17 提到 25、风格从 47 提到 55、人机工效从 53 降到 45。'
    source: '据 Catalog.cs:156、Catalog.cs:886、Fittings.cs:142-145、Items.cs:144-150、Items.cs:198-200、Items.cs:228-231、Items.cs:235-238'
  - type: 'order'
    text: '改枪单顾客会点名一项靠配件能提升的属性，要求提高 8/10/12 点（对应一、二、三档枪）；gse_w023 是一档枪、要 8 点，它单件给火力 +8、风格 +8，两项都刚好够，人机工效则倒扣 8 点。改枪单只在符合条件的服务订单里占 50%。'
    source: '据 ModOrders.cs:17、ModOrders.cs:107-143、ModOrders.cs:175-181'
sources:
  - source: '林肯军火行 T1 配件'
    detail: '好感度 Lv.0 起就有，属第一档（T1）；每种每天 3 件，到店与电话 3955 共用当日库存（据 LincolnGoods.cs:63-104、LincolnGoods.cs:181-184、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:479）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，取自《枪械目录》第 3 章的全部配件，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:19-52、Books/gse_manual_zh.json:419-421）。'
related:
  - 'gse_w023'
  - 'gse_w102'
  - 'gse_w095'
  - 'gse_a048'
notes: '适配面只有 3 个对象，是本批最窄的配件之一；其中 printed_gun 与 handmade_pistol 是游戏原有的枪，只有 gse_w023 是本 mod 的 .22 运动手枪。弹匣只装同口径的枪，.22 弹匣不能塞进 10 毫米或 .45 的手枪（据 Catalog.cs:156、Fittings.cs:142-145、Books/gse_catalog_zh.json:192）。'
---

