---
item_id: 'xiaowo_auction_root_access_lattice'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍黑市掮客:带 CONTRABAND_ITEM_TAG,在违禁品商人的收购标签与 id 清单里;54000 是违禁品箱里仅次于军规母钥(65000)的高价货,单件吃掉 10 万预算的一半多'
    source: '据 AuctionMerchants.cs:112-118,127-138,196-205;AuctionMerchantRules.cs:42-51'
  - type: 'trade'
    text: '当赠礼交给黑市掮客时按 54000 计入累计额,一件直接到核心伙伴(+10% 收购,到访预算 200000);到顶后不再收赠礼,所以它是把黑市关系一次拉满的捷径'
    source: '据 AuctionMerchantRelations.cs:155-175,197-236;AuctionMerchantRules.cs:7-51'
  - type: 'limit'
    text: 'itemTypes 是空的:既不是 WEAPON、MODULE 也不是 ACCESS_CARD,原生模板 junk;开不了锁、装不进设备槽、当不了武器,只作为封装完整的藏品与高价转售货'
    source: '据 AuctionNewItems.cs:38;AuctionExclusiveCatalog.cs:248-289;AuctionExclusiveSpec.cs:27'
  - type: 'story'
    text: '持有即记入藏品收集册的违禁品栏;违禁品栏共 17 件且它是最贵的一档,集齐领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,83-117;AuctionExclusiveCatalog.cs:243-246'
sources:
  - source: '夜拍集装箱'
    detail: '违禁品箱的 tier 3 货物,只有高级场的货池能到 tier 3;54000 越过高级场 40000 的分档线,落进权重 1 的唯一稀档,是全场最难开出的货物之一(据 AuctionLootRules.cs:13-26,44-47,150-154;AuctionCatalog.cs:240-280)'
related:
  - 'xiaowo_auction_master_key'
  - 'xiaowo_auction_biometric_spoofer'
  - 'xiaowo_auction_record_scrambler'
  - 'xiaowo_auction_coilgun'
  - 'xiaowo_auction_container'
notes: '价格 54000,占 3×3 格;标签只有 CONTRABAND_ITEM_TAG,itemTypes 为空(据 AuctionNewItems.cs:38;AuctionExclusiveCatalog.cs:248-289);tier 3 因此带 CONTRABAND_LEVEL_HIGH(据 AuctionExclusiveFactory.cs:19-30);不可堆叠、单位数量 1(据 AuctionExclusiveFactory.cs:147-148)。'
---
