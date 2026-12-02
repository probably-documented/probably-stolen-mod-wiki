---
item_id: 'xiaowo_auction_black_decoder'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍黑市掮客:违禁品商人按分类接受本件,收购价随赠礼累计额上浮,0/3/6/10% 对应 0/3000/10000/25000¢'
    source: '据 AuctionMerchants.cs:132-138,196-205;AuctionMerchantRules.cs:7-40;AuctionMerchantRelations.cs:109-138'
  - type: 'trade'
    text: '当赠礼交给黑市掮客时按现值 5900 计入累计额,一件就能达到熟客档(+3%),两件可越过 10000 的合作档(+6%);赠出的本件会被销毁'
    source: '据 AuctionMerchantRelations.cs:155-170,220-236;AuctionMerchantRules.cs:7-40,62-69'
  - type: 'limit'
    text: '是 MODULE 类型但不在可安装模块名单里,拖到模组槽没有反应;它的作用是货,不是设备'
    source: '据 AuctionItemLinkRules.cs:60-67;AuctionExclusiveCatalog.cs:248-289'
  - type: 'story'
    text: '持有即记入藏品收集册的违禁品栏,集齐该分类领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,93-117'
sources:
  - source: '夜拍集装箱'
    detail: '违禁品箱的候选货物(tier 1),三档会场的箱子都可能开出,但箱内货物按目标价值与主类别比例抽选,并和原版违禁品混在一起,不是必出(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:37-137;AuctionNightMarketRules.cs:114-121)'
related:
  - 'xiaowo_auction_signal_jammer'
  - 'xiaowo_auction_record_scrambler'
  - 'xiaowo_auction_biometric_spoofer'
  - 'xiaowo_auction_cipher_ledger'
  - 'xiaowo_auction_container'
notes: '价格 5900,占 2×2 格;类型为 CONTRABAND_ITEM_TAG 与 MODULE,tier 1 只带 CONTRABAND_LEVEL_MID(据 AuctionExclusiveFactory.cs:19-30);原生模板是 junk,不可堆叠、单位数量为 1(据 AuctionExclusiveFactory.cs:147-148)。'
---
