---
item_id: 'xiaowo_auction_herald_signet'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '只卖给夜拍藏品经纪:本件属奢侈品类,收购 id 清单里单独列了它,另外三位采购员只按各自类别的标签收货,谁都不认 LUXURY_ITEM;等经纪到店把戒指放上称重交易台,成交价按累计赠礼上浮 0/3/6/10%,12000 的货值相当于未建立合作时 10 万预算的 12%'
    source: '据 AuctionMerchants.cs:127-138,167-183,196-205;AuctionMerchantRules.cs:31-51'
  - type: 'order'
    text: '接奢侈品采购委托时按实际成交计入:普通单要 3-5 件、每件成交均价至少 100¢,本件一件只顶 1 件进度;第 3、6、9…周出现的「指定 1 件一级物品」单不会点到它,二级货不在指定名单里'
    source: '据 AuctionCommissions.cs:18-44,96-112;AuctionOrderRules.cs:34-40,52-60'
  - type: 'limit'
    text: '虽然叫印戒,源码只给它挂了 LUXURY_ITEM:没有 JEWELRY 标签,也没有佩戴、属性或双击使用回调,拿在手里不会提供任何加成'
    source: '据 AuctionExclusiveCatalog.cs:248-262;AuctionExclusiveSpec.cs:27;AuctionExclusiveFactory.cs:138-222,255-274'
  - type: 'story'
    text: '持有即记入藏品收集册的奢侈品栏;该栏共 17 件,集齐领 2000¢,全册 68 件集齐再领 5000¢'
    source: '据 AuctionCollection.cs:26-36,83-117;AuctionExclusiveCatalog.cs:243-246'
sources:
  - source: '夜拍集装箱'
    detail: '奢侈品箱的候选货物(tier 2),只有中级场与高级场的箱子能出;12000 的货值在中级场(阈值 150/1000/6000/20000)与高级场(阈值 500/3000/10000/40000)都落在抽货权重 5 的那一档,属于不常见的价位;箱内按目标价值抽货,拍下后在店里开箱才到手(据 AuctionCatalog.cs:240-280,300-311;AuctionLootRules.cs:13-26,37-137;AuctionNightMarketRules.cs:114-121)'
related:
  - 'xiaowo_auction_black_diamond'
  - 'xiaowo_auction_imperial_diadem'
  - 'xiaowo_auction_platinum_trophy'
  - 'xiaowo_auction_orbital_watch'
  - 'xiaowo_auction_container'
notes: '价格 12000,占 1×1 格(本批唯一的单格藏品);类型 LUXURY_ITEM,tier 2;原生模板 junk,单位数量固定为 1、不可堆叠(据 AuctionNewItems.cs:26;AuctionExclusiveSpec.cs:21-27;AuctionExclusiveFactory.cs:147-148);当赠礼送出可一次把奢侈品累计额推到 12000,即合作伙伴档(+6%),离核心伙伴的 25000 还差 13000。'
---
