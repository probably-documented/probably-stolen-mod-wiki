---
item_id: 'xiaowo_auction_orbital_watch'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍藏品经纪:本件带 LUXURY_ITEM,收购 id 清单里有它,32000 的货值配上 0/3/6/10% 的关系加成;单件就超过未建立合作时 10 万预算的三成'
    source: '据 AuctionMerchants.cs:127-138,167-183,196-205;AuctionMerchantRules.cs:31-51'
  - type: 'trade'
    text: '当赠礼送出时按 32000 计入奢侈品累计额,一件越过 25000 的核心伙伴线(+10% 收购,到访预算 200000);比凑一堆小数目的藏品省事,但表本身会被销毁'
    source: '据 AuctionMerchantRelations.cs:155-170,197-270;AuctionMerchantRules.cs:7-51'
  - type: 'limit'
    text: '只是 LUXURY_ITEM:源码没有时钟、装备或属性回调,双击不动作;占 2×2 格,和多数藏品一样只有转售、送礼与收集三种去处'
    source: '据 AuctionExclusiveCatalog.cs:248-262;AuctionExclusiveSpec.cs:21,27;AuctionExclusiveFactory.cs:138-222'
  - type: 'story'
    text: '持有即记入藏品收集册的奢侈品栏;该栏 17 件,集齐领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,83-117'
sources:
  - source: '夜拍集装箱'
    detail: '奢侈品箱的候选货物(tier 2),只有中级场与高级场的箱子能出;32000 超过中级场的 20000 阈值,在中级场是抽货权重 1 的最稀档,到高级场(阈值 10000/40000)是权重 5 的档,所以实际多见于高级场(据 AuctionCatalog.cs:240-280,300-311;AuctionLootRules.cs:13-26,37-137)'
related:
  - 'xiaowo_auction_herald_signet'
  - 'xiaowo_auction_micro_engraving'
  - 'xiaowo_auction_platinum_trophy'
  - 'xiaowo_auction_gilt_music_box'
  - 'xiaowo_auction_container'
notes: '价格 32000,占 2×2 格;类型 LUXURY_ITEM,tier 2,原生模板 junk;不可堆叠、单位数量为 1(据 AuctionExclusiveCatalog.cs:206;AuctionExclusiveSpec.cs:21-27;AuctionExclusiveFactory.cs:147-148);比纹章蓝宝石印戒(12000)贵 20000,比星际赛事白金奖杯(24000)贵 8000。'
---
