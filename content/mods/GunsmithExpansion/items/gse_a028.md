---
item_id: 'gse_a028'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的枪管槽（消音器位置）：给风格 +25%、后坐力控制 +15%，人机工效 −4%（固定 +8、+5、−1），成色良好时把 gse_w012 的风格从 77 提到 104、后坐力控制从 92 提到 110、人机工效从 25 降到 23。允许清单有 41 把枪，例如 gse_w001、gse_w012、gse_w040、gse_w141。'
    source: '据 Catalog.cs:159、Fittings.cs:160-170、Items.cs:136-142、Items.cs:228-231、Items.cs:235-238'
  - type: 'order'
    text: '改枪单顾客会点名一项靠配件能提升的属性，要求提高 8/10/12 点（对应一、二、三档枪）；在 gse_w012 上单件给风格 +27、后坐力控制 +18，两项都够三档枪的 12 点，人机工效则倒扣 2 点。改枪单只在符合条件的服务订单里占 50%。'
    source: '据 ModOrders.cs:17、ModOrders.cs:107-143、ModOrders.cs:175-181'
sources:
  - source: '林肯军火行 T2 配件'
    detail: '好感度到 Lv.1 后上架，属第二档（T2）；每种每天 3 件，到店与电话 3955 共用当日库存（据 LincolnGoods.cs:63-104、LincolnGoods.cs:181-184、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:479）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，取自《枪械目录》第 3 章的全部配件，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:19-52、Books/gse_manual_zh.json:419-421）。'
related:
  - 'gse_w012'
  - 'gse_w040'
  - 'gse_w001'
  - 'gse_a044'
  - 'gse_a012'
notes: '数据里的槽位是 barrel_suppressor，装配时映射到枪管槽，所以和制退器、补偿器二选一（据 Mounting.cs:52-70、Items.cs:136-142）。它比 gse_a012 双膛消音器风格高 3 个点、后坐力控制低 2 个点，价格同为 55 信用点，但允许清单 41 把对 17 把，通用性高得多。'
---

