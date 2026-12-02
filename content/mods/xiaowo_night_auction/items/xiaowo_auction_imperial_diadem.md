---
item_id: 'xiaowo_auction_imperial_diadem'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '只卖给夜拍藏品经纪:别的采购员不收 LUXURY_ITEM;56000 是全 mod 第二贵的货值,一次就占掉未建立合作时 10 万预算的一半以上'
    source: '据 AuctionMerchants.cs:127-138,196-205;AuctionMerchantRules.cs:42-51'
  - type: 'trade'
    text: '当赠礼送出时按 56000 计入奢侈品累计额,从零一步跨过 25000 的核心伙伴线(+10% 收购,下次到访预算 200000);代价是冠冕本身被销毁,只在准备长期做奢侈品生意时值得'
    source: '据 AuctionMerchantRelations.cs:155-170,197-270;AuctionMerchantRules.cs:7-18,31-51'
  - type: 'story'
    text: '持有即记入藏品收集册的奢侈品栏;该栏 17 件,集齐领 2000¢,全册集齐 5000¢'
    source: '据 AuctionCollection.cs:26-36,83-117'
  - type: 'limit'
    text: '只挂 LUXURY_ITEM:没有 JEWELRY 或装备标签,双击不会佩戴,也不给任何属性;它占 3×2 格,是本批占地最大的一件,库存紧张时不好摆'
    source: '据 AuctionExclusiveCatalog.cs:248-262;AuctionExclusiveSpec.cs:21,27'
sources:
  - source: '夜拍集装箱'
    detail: '奢侈品箱的候选货物(tier 3),只有高级场的箱子能出;56000 超过高级场最高的 40000 价值阈值,抽货权重掉到最低的 1 档,是奢侈类里最难抽到的价位之一(据 AuctionCatalog.cs:240-280,300-311;AuctionLootRules.cs:13-26,37-137)'
related:
  - 'xiaowo_auction_black_diamond'
  - 'xiaowo_auction_platinum_trophy'
  - 'xiaowo_auction_herald_signet'
  - 'xiaowo_auction_orbital_watch'
  - 'xiaowo_auction_container'
notes: '价格 56000,占 3×2 格;类型 LUXURY_ITEM,tier 3,原生模板 junk;不可堆叠、单位数量为 1(据 AuctionNewItems.cs:28;AuctionExclusiveSpec.cs:21-27;AuctionExclusiveFactory.cs:147-148);比无主权黑钻(68000)便宜 12000,是本 mod 第二贵的奢侈品。'
---
