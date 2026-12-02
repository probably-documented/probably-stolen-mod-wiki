---
item_id: 'xiaowo_auction_clone_electrode'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍黑市掮客:3300 的货值单件赠礼就能越过 3000 的熟客线(+3%),两件 6600 仍差 3400 才到 10000 的合作档;收购价按赠礼累计额上浮'
    source: '据 AuctionMerchants.cs:185-205;AuctionMerchantRules.cs:7-40;AuctionMerchantRelations.cs:109-138'
  - type: 'limit'
    text: '名字像克隆或义体配件,但源码里没有植入、克隆或电极相关的配方与回调,原生模板是 junk;实际身份就是一件带违禁标签的货物'
    source: '据 AuctionNewItems.cs:33;AuctionExclusiveCatalog.cs:248-289;AuctionExclusiveSpec.cs:27'
  - type: 'story'
    text: '持有即记入藏品收集册的违禁品栏;该栏共 17 件,集齐领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,93-117;AuctionExclusiveCatalog.cs:243-246'
sources:
  - source: '夜拍集装箱'
    detail: '违禁品箱的 tier 1 候选货物,三档会场都进池;3300 在新手场是第 4 档(权重 5),中级与高级场是第 3 档(20);细长的 1×2 占地让它在小箱子里也能塞进去(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:13-26,37-115)'
related:
  - 'xiaowo_auction_cipher_ledger'
  - 'xiaowo_auction_smuggling_route_drive'
  - 'xiaowo_auction_signal_jammer'
  - 'xiaowo_auction_black_decoder'
  - 'xiaowo_auction_container'
notes: '价格 3300,占 1×2 格;类型列表为空,只有 CONTRABAND_ITEM_TAG 标签,tier 1 带 CONTRABAND_LEVEL_MID(据 AuctionExclusiveCatalog.cs:248-289;AuctionNewItems.cs:33;AuctionExclusiveFactory.cs:19-30);原生模板 junk,不可堆叠(据 AuctionExclusiveFactory.cs:147-148)。'
---
