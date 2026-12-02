---
item_id: 'xiaowo_auction_hemostatic_foam'
mod: 'xiaowo_night_auction'
usage:
  - type: 'use'
    text: '双击使用,按原版止血绷带的条件稳定伤势,使用后消耗一件;模板同为 hemostatic_bandage_item,效果与战地止血敷料一致,区别只在 1200 的货值和 2×2 的占地'
    source: '据 AuctionItemLinkRules.cs:28-30,110;AuctionItemLinks.cs:79-123;AuctionExclusiveCatalog.cs:194'
  - type: 'sell'
    text: '卖给夜拍医疗采购员:医疗商人按 MEDICAL 收下本件,收购价随赠礼累计额上浮 0/3/6/10%;1200 的货值适合中期成批清货'
    source: '据 AuctionMerchants.cs:132-138,196-205;AuctionMerchantRules.cs:7-40;AuctionMerchantRelations.cs:109-138'
  - type: 'trade'
    text: '当赠礼送出时按 1200 计入医疗累计额,三件越过 3000 的熟客线,九件才到 10000 的合作档;赠出即销毁,不留自用'
    source: '据 AuctionMerchantRelations.cs:155-170,197-236;AuctionMerchantRules.cs:7-18,62-69'
  - type: 'story'
    text: '持有即记入藏品收集册的医疗栏,集齐医疗分类领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,93-117'
sources:
  - source: '夜拍集装箱'
    detail: '医疗箱的候选货物(tier 1),三档会场都能出;箱内货物按目标价值抽选,1200 位于低价与中价之间,常作为补足货值的第二三件货出现(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:37-137;AuctionNightMarketRules.cs:114-121)'
related:
  - 'xiaowo_auction_field_dressing'
  - 'xiaowo_auction_sterile_gauze'
  - 'xiaowo_auction_nano_suture'
  - 'xiaowo_auction_container'
notes: '价格 1200,占 2×2 格;类型 MEDICAL,tier 1;原生模板是原版止血绷带,描述在 Configure 里改成稳定伤势(据 AuctionItemLinkRules.cs:28-30,110);不可堆叠(据 AuctionExclusiveFactory.cs:147-148)。'
---
