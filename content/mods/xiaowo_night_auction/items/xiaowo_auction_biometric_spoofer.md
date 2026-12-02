---
item_id: 'xiaowo_auction_biometric_spoofer'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍黑市掮客:违禁品商人接受 CONTRABAND_ITEM_TAG 并单独列了本件 id,收购价按赠礼累计额上浮,最高 10%'
    source: '据 AuctionMerchants.cs:132-138,196-205;AuctionMerchantRules.cs:7-40;AuctionMerchantRelations.cs:109-138'
  - type: 'trade'
    text: '可当赠礼交给黑市掮客:赠礼会被销毁并按其当前价值记入累计额,本件 27000 一件就够跨过 25000 的门槛,直接把该商人推到核心伙伴(+10% 收购,预算 200000)'
    source: '据 AuctionMerchantRelations.cs:155-170,197-236;AuctionMerchantRules.cs:7-51,62-69'
  - type: 'limit'
    text: '带 MODULE 类型但装不进模组槽:可安装模块只认自校准制造核心与量子同步控制板,本件没有安装回调,也不提供品质或效率加成'
    source: '据 AuctionItemLinkRules.cs:60-67;AuctionExclusiveCatalog.cs:248-289;AuctionItemLinks.cs:139-191'
  - type: 'story'
    text: '持有即记入藏品收集册的违禁品栏,集齐该分类可领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,93-117'
sources:
  - source: '夜拍集装箱'
    detail: '违禁品箱的候选货物(tier 2),所以只在中级场和高级场的箱子里进池,新手场看不到;箱内货物按目标价值抽选,开箱才能取出(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:37-137;AuctionNightMarketRules.cs:114-121)'
related:
  - 'xiaowo_auction_black_decoder'
  - 'xiaowo_auction_root_access_lattice'
  - 'xiaowo_auction_record_scrambler'
  - 'xiaowo_auction_master_key'
  - 'xiaowo_auction_container'
notes: '价格 27000,占 2×3 格;类型为 CONTRABAND_ITEM_TAG 与 MODULE,tier 2 让它带 CONTRABAND_LEVEL_HIGH(据 AuctionExclusiveFactory.cs:19-30,170-196);原生模板是 junk,没有饮用、治疗或安装交互。'
---
