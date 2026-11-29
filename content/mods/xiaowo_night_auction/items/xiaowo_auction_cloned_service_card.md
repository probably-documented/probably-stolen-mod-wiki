---
item_id: 'xiaowo_auction_cloned_service_card'
mod: 'xiaowo_night_auction'
usage:
  - type: 'use'
    text: '对需要服务权限的锁箱使用,判定与开箱流程沿用原版服务钥匙卡 ser_keycard;开一只消耗一张,不能重复使用'
    source: '据 AuctionNewItems.cs:30;AuctionItemLinks.cs:66-123;AuctionExclusiveFactory.cs:108-123'
  - type: 'limit'
    text: '是单张消耗品,没有伪造通行芯片那种 10 次计数与按剩余次数折价;用完即消失,也不是能开所有锁的通用钥匙'
    source: '据 AuctionForgedPass.cs:9-11,20-47;AuctionExclusiveCatalog.cs:208'
  - type: 'sell'
    text: '卖给夜拍黑市掮客:650 一件,单件达不到 3000 的熟客线,通常和其它违禁品一起凑赠礼;收购价按累计额上浮 0/3/6/10%'
    source: '据 AuctionMerchants.cs:185-205;AuctionMerchantRules.cs:7-40;AuctionMerchantRelations.cs:109-138'
  - type: 'story'
    text: '持有即记入藏品收集册的违禁品栏;该栏共 17 件,集齐领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,93-117;AuctionExclusiveCatalog.cs:243-246'
sources:
  - source: '夜拍集装箱'
    detail: '违禁品箱的 tier 1 候选货物,三档会场都进池;650 在新手场是第 3 档(权重 20),中级与高级场升到第 2 档(60),是箱里较常见的填充货(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:13-26,150-154;AuctionRules.cs:75-83)'
related:
  - 'xiaowo_auction_forged_pass'
  - 'xiaowo_auction_spoof_entry_strip'
  - 'xiaowo_auction_master_key'
  - 'xiaowo_auction_black_decoder'
  - 'xiaowo_auction_container'
notes: '价格 650,占 2×1 格;类型 ACCESS_CARD,标签带 CONTRABAND_ITEM_TAG 与 ACCESS_CARD,tier 1 为 CONTRABAND_LEVEL_MID;原生模板是原版服务钥匙卡 ser_keycard(据 AuctionExclusiveCatalog.cs:248-289;AuctionNewItems.cs:30;AuctionExclusiveFactory.cs:19-30);不可堆叠、单位 1(据 AuctionExclusiveFactory.cs:147-148)。'
---
