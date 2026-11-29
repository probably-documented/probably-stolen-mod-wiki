---
item_id: 'xiaowo_auction_coolant_cartridge'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍工程承包商:420 的货值,工程商人按 MATERIAL 标签收,收购价随赠礼累计额上浮 0/3/6/10%;单件离 3000 的熟客线还差很远,适合成批清货'
    source: '据 AuctionMerchants.cs:185-205;AuctionMerchantRules.cs:7-40;AuctionMerchantRelations.cs:109-138'
  - type: 'limit'
    text: '是 MATERIAL,却不在三件可维修材料名单里(只有陶瓷保险芯、编织线束、轴承组能拖去修模组),源码也没有以它为材料的配方或冷却交互;它只是能卖的工业耗材'
    source: '据 AuctionItemLinkRules.cs:47-58,112-115;AuctionExclusiveCatalog.cs:248-289;AuctionExclusiveSpec.cs:27'
  - type: 'story'
    text: '持有即记入藏品收集册的工程栏;该栏共 17 件,集齐领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,93-117;AuctionExclusiveCatalog.cs:243-246'
sources:
  - source: '夜拍集装箱'
    detail: '工程箱的 tier 1 候选货物,三档会场都进池;420 在中级场最容易出(权重 60),新手场降到 20,高级场因为低于 500 的门槛反而只有 14(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:13-26,150-154)'
related:
  - 'xiaowo_auction_microreactor'
  - 'xiaowo_auction_ceramic_fuse'
  - 'xiaowo_auction_braided_cable'
  - 'xiaowo_auction_control_core'
  - 'xiaowo_auction_container'
notes: '价格 420,占 1×2 格;类型 MATERIAL,原生模板 junk,不可堆叠、单位 1(据 AuctionNewItems.cs:41;AuctionExclusiveCatalog.cs:248-289;AuctionExclusiveFactory.cs:147-148);比陶瓷保险芯贵 340,比编织线束贵 230。'
---
