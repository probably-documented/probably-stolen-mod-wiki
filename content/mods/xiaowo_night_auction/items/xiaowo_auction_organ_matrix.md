---
item_id: 'xiaowo_auction_organ_matrix'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍医疗采购员:62000 是全 mod 医疗类最高货值,核心伙伴的 200000 到访预算能被它吃掉近三分之一;因为生成时还挂了 CONTRABAND 标签,黑市掮客的收购标签清单同样认它'
    source: '据 AuctionMerchants.cs:132-138,196-205;AuctionMerchantRules.cs:42-51;AuctionExclusiveFactory.cs:170-182'
  - type: 'trade'
    text: '当赠礼送出按 62000 计入医疗累计额,一件直接跨过 25000 的核心伙伴线(+10% 收购、预算 200000);代价是矩阵本身销毁'
    source: '据 AuctionMerchantRelations.cs:155-170,197-272;AuctionMerchantRules.cs:7-51'
  - type: 'limit'
    text: '除 MEDICAL 外还带 CONTRABAND_ITEM_TAG,tier 3 因此在生成时被打上 CONTRABAND 与 CONTRABAND_LEVEL_HIGH,按原版高阶违禁品处理;但它没有打印回调,不能真的产出器官'
    source: '据 AuctionExclusiveCatalog.cs:200;AuctionExclusiveFactory.cs:19-30,170-182'
  - type: 'story'
    text: '持有即记入藏品收集册的医疗栏,医疗 17 件集齐领 2000¢,全册 5000¢;它也是医疗栏里最贵的一件'
    source: '据 AuctionCollection.cs:26-57,93-117;AuctionExclusiveCatalog.cs:194-201'
sources:
  - source: '夜拍集装箱'
    detail: '医疗箱的候选货物(tier 3),只有高级场能出(候选上限 = 场次+1);62000 在任何场次都落在最高稀有档(权重 1),抽中概率最低;高级场入场费 1500¢(据 AuctionCatalog.cs:262-271;AuctionLootRules.cs:13-26,44-46;AuctionRules.cs:45-53)'
related:
  - 'xiaowo_auction_organ_case'
  - 'xiaowo_auction_bioprint_console'
  - 'xiaowo_auction_regen_core'
  - 'xiaowo_auction_surgical_arm'
  - 'xiaowo_auction_container'
notes: '价格 62000,占 2×2 格;类型 MEDICAL,tier 3,另带 CONTRABAND_ITEM_TAG,生成时记 CONTRABAND_LEVEL_HIGH;不可堆叠、单位 1(据 AuctionExclusiveCatalog.cs:200;AuctionExclusiveFactory.cs:19-30,147-148)。'
---
