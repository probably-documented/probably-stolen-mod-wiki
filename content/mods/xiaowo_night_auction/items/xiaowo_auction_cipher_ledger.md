---
item_id: 'xiaowo_auction_cipher_ledger'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍黑市掮客:本件靠 CONTRABAND_ITEM_TAG 进收购清单,收购价随赠礼累计额上浮 0/3/6/10%;4500 的货值单件就到熟客线(+3%),但还差 5500 才到合作档'
    source: '据 AuctionMerchants.cs:185-205;AuctionMerchantRules.cs:7-40;AuctionMerchantRelations.cs:109-138'
  - type: 'limit'
    text: '源码只给它违禁品标签,没有 ACCESS_CARD、WEAPON、MODULE 类型,也没有任何目标交互回调;它不能开锁、不能装槽,纯粹是账本货物'
    source: '据 AuctionExclusiveCatalog.cs:210,248-289;AuctionExclusiveSpec.cs:27;AuctionExclusiveFactory.cs:197-203'
  - type: 'story'
    text: '持有即记入藏品收集册的违禁品栏;该栏共 17 件,集齐领 2000¢,全册再领 5000¢'
    source: '据 AuctionCollection.cs:26-36,93-117;AuctionExclusiveCatalog.cs:243-246'
sources:
  - source: '夜拍集装箱'
    detail: '违禁品箱的 tier 1 候选货物,三档会场都进池;价值 4500 在新手场属于第 4 档(权重 5),中级与高级场落到第 3 档(20),因此中高级场更容易抽到(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:13-26,37-115)'
related:
  - 'xiaowo_auction_smuggling_route_drive'
  - 'xiaowo_auction_record_scrambler'
  - 'xiaowo_auction_clone_electrode'
  - 'xiaowo_auction_black_decoder'
  - 'xiaowo_auction_container'
notes: '价格 4500,占 2×2 格;类型列表为空(只有 CONTRABAND_ITEM_TAG 标签),tier 1 只带 CONTRABAND_LEVEL_MID(据 AuctionExclusiveCatalog.cs:210,248-289;AuctionExclusiveFactory.cs:19-30);原生模板 junk,不可堆叠、单位 1(据 AuctionExclusiveFactory.cs:147-148)。'
---
