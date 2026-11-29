---
item_id: 'xiaowo_auction_field_dressing'
mod: 'xiaowo_night_auction'
usage:
  - type: 'use'
    text: '双击使用,按原版止血绷带的条件和效果处理伤势,使用后消耗一件;能不能用、对谁用都由原生 hemostatic_bandage_item 模板判定,没有额外加成'
    source: '据 AuctionNewItems.cs:11;AuctionExclusiveFactory.cs:114-123;AuctionItemLinks.cs:79-123'
  - type: 'sell'
    text: '卖给夜拍医疗采购员:走 MEDICAL 分类,商人收购清单里直接列了本件,收购价按赠礼累计额上浮,最高 +10%;480 的货值适合成批出手'
    source: '据 AuctionMerchants.cs:132-138,196-205;AuctionMerchantRules.cs:7-40;AuctionMerchantRelations.cs:109-138'
  - type: 'trade'
    text: '当赠礼送出时按 480 计入医疗累计额,七件才够 3000 的熟客线;真要拿它冲关系,不如先留着自用止血'
    source: '据 AuctionMerchantRelations.cs:155-170,197-236;AuctionMerchantRules.cs:7-18,62-69'
  - type: 'story'
    text: '持有即记入藏品收集册的医疗栏,集齐医疗分类领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,93-117'
sources:
  - source: '夜拍集装箱'
    detail: '医疗箱的候选货物(tier 1),三档会场都能出;箱内货物按目标价值抽选,480 属于低价医疗货,常被用于把小箱子的货值顶到目标线(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:37-137;AuctionNightMarketRules.cs:114-121)'
related:
  - 'xiaowo_auction_hemostatic_foam'
  - 'xiaowo_auction_sterile_gauze'
  - 'xiaowo_auction_nano_suture'
  - 'xiaowo_auction_container'
notes: '价格 480,占 2×1 格;类型 MEDICAL,tier 1;原生模板是原版止血绷带(据 AuctionNewItems.cs:11);不可堆叠、单位数量固定为 1(据 AuctionExclusiveFactory.cs:147-148)。'
---
