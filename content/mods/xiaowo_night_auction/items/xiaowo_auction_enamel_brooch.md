---
item_id: 'xiaowo_auction_enamel_brooch'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍藏品经纪:本件走奢侈品分类,商人收购清单里直接列了它的 id,收购价按赠礼累计额上浮,最高 +10%;180 的货值偏小,主要用来清空箱子里的低价奢侈品'
    source: '据 AuctionMerchants.cs:132-138,196-205;AuctionMerchantRules.cs:7-40;AuctionMerchantRelations.cs:109-138'
  - type: 'trade'
    text: '当赠礼送出时只按 180 计入奢侈品累计额,一件几乎推不动 3000 的熟客线,通常成批当赠礼补齐尾数;赠出即销毁'
    source: '据 AuctionMerchantRelations.cs:155-170,197-236;AuctionMerchantRules.cs:7-18,62-69'
  - type: 'limit'
    text: '不增加橱窗吸引力,也不能当首饰佩戴:标签只有 LUXURY_ITEM,没有 JEWELRY,展示加成只给殖民时代风景画、鎏金机械音乐盒、星际赛事白金奖杯三件'
    source: '据 AuctionExclusiveCatalog.cs:19,248-262;AuctionItemLinkRules.cs:74-83'
  - type: 'story'
    text: '持有即记入藏品收集册的奢侈品栏,集齐奢侈品分类领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,93-117'
sources:
  - source: '夜拍集装箱'
    detail: '奢侈品箱的候选货物(tier 1),三档会场都能进池,是全表最便宜的奢侈品;箱内货物按目标价值抽选,新手场的小箱子最容易见到它(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:37-137;AuctionNightMarketRules.cs:114-121)'
related:
  - 'xiaowo_auction_silver_lighter'
  - 'xiaowo_auction_pocket_watch'
  - 'xiaowo_auction_micro_engraving'
  - 'xiaowo_auction_container'
notes: '价格 180,占 1×1 格;类型 LUXURY_ITEM,tier 1;不可堆叠(据 AuctionExclusiveFactory.cs:147-148);原生模板为 junk,双击没有使用效果(据 AuctionNewItems.cs:19)。'
---
