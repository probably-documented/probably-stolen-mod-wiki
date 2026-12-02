---
item_id: 'gse_a014'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的导轨槽：给风格 +22%、精准度 +48%，固定加成 +7、+14，人机工效 −15%（固定 −5）（成色良好时把 gse_w001 的精准度从 86 提到 141，风格从 90 提到 116，人机工效从 1 降到 0）。允许清单只有 21 把长枪，以精确步枪为主，例如 gse_w001、gse_w007、gse_w097、gse_w124、gse_w138。'
    source: '据 Catalog.cs:149、Fittings.cs:101-108、Items.cs:126-134、Items.cs:235-238'
  - type: 'order'
    text: '改枪单顾客会点名一项靠配件能提升的属性，要求提高 8/10/12 点（对应一、二、三档枪）；在 gse_w001 上单件就把精准度加 55 点、风格加 26 点，任何档位的精准度要求都能满足。改枪单只在符合条件的服务订单里占 50%。'
    source: '据 ModOrders.cs:17、ModOrders.cs:107-143、ModOrders.cs:175-181'
sources:
  - source: '林肯军火行 T4 配件'
    detail: '好感度到 Lv.3 后才上架，是四档配件里的最高一档（T4），也是全 mod 里只有 7 种的稀有档；每种每天 3 件，到店与电话 3955 共用当日库存，Lv.4 时每天备货翻倍为 6 件（据 LincolnGoods.cs:63-104、LincolnGoods.cs:181-184、LincolnGoods.cs:533、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:479）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，取自《枪械目录》第 3 章的全部配件，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:19-52、Books/gse_manual_zh.json:419-421）。'
related:
  - 'gse_w001'
  - 'gse_a025'
  - 'gse_a046'
  - 'gse_a051'
notes: '六项属性里它把精准度推得最高，代价是人机工效 −15%：人机工效本来就低的枪（gse_w001 只有 1）会掉到 0。只装在远距离射击的精确步枪上才划算，近战枪不必占这个导轨槽（据 Catalog.cs:149）。'
---
