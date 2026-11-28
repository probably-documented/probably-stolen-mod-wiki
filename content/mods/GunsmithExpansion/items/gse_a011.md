---
item_id: 'gse_a011'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的导轨槽：给风格 +10%、人机工效 +3%、精准度 +6%，固定加成 +3、+1、+2（成色良好时在 gse_w001 上精准度从 86 提到 93，风格从 90 提到 102，人机工效从 1 提到 2）。允许清单有 25 把枪，例如 gse_w001、gse_w007、gse_w012、gse_w028、gse_w131。'
    source: '据 Catalog.cs:146、Fittings.cs:74-81、Items.cs:126-134、Items.cs:235-238'
  - type: 'order'
    text: '改枪单顾客会点名一项靠配件能提升的属性，要求提高 8/10/12 点（对应一、二、三档枪）；在 gse_w001 上它给风格 +12、精准度 +7、人机工效 +1，只有风格够三档枪的 12 点，精准度连最低的 8 点都不够，要再叠别的导轨配件。改枪单只在符合条件的服务订单里占 50%。'
    source: '据 ModOrders.cs:17、ModOrders.cs:107-143、ModOrders.cs:175-181'
sources:
  - source: '林肯军火行 T1 配件'
    detail: '好感度 Lv.0 起就有，属第一档（T1）；每种每天 3 件，到店与电话 3955 共用当日库存（据 LincolnGoods.cs:63-104、LincolnGoods.cs:181-184、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:479）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，取自《枪械目录》第 3 章的全部配件，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:19-52、Books/gse_manual_zh.json:419-421）。'
related:
  - 'gse_w001'
  - 'gse_a005'
  - 'gse_a014'
  - 'gse_a056'
notes: '名字叫镜座，但游戏里没有把瞄具叠装在镜座上的机制：它自己就是一件导轨槽配件，装上后导轨槽就满了，不能同时再装红点镜或瞄准镜。它比红点镜便宜、加成小，常在不想用光学瞄具时补一点风格与精准度。'
---
