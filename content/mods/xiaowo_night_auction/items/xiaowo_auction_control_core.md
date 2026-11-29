---
item_id: 'xiaowo_auction_control_core'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍工程承包商:工程商人同时收 MODULE 与 MACHINE 标签,本件又被单独列进收购 id 清单;5700 的货值单件赠礼就到熟客线(+3%)'
    source: '据 AuctionMerchants.cs:132-138,185-205;AuctionMerchantRules.cs:7-40;AuctionMerchantRelations.cs:109-138'
  - type: 'limit'
    text: '虽然是 MODULE 类型,却不在可安装模块名单里:全套只有自校准制造核心(+15% 品质)和量子同步控制板(+10% 效率)会写入模块加成与 MODULE_TAG;本件原生模板是 junk,既装不进模组槽也拿不到加成,只能当货'
    source: '据 AuctionItemLinkRules.cs:60-67,118-119;AuctionItemLinks.cs:139-190;AuctionExclusiveSpec.cs:27'
  - type: 'story'
    text: '持有即记入藏品收集册的工程栏;该栏共 17 件,集齐领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,93-117;AuctionExclusiveCatalog.cs:243-246'
sources:
  - source: '夜拍集装箱'
    detail: '工程箱的 tier 1 候选货物,三档会场都进池;5700 在新手场是第 4 档(权重 5),中级与高级场落到第 3 档(20),比同栏的精密加工主轴头(11000)便宜一半(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:13-26,37-115)'
related:
  - 'xiaowo_auction_fabricator_core'
  - 'xiaowo_auction_quantum_controller'
  - 'xiaowo_auction_microreactor'
  - 'xiaowo_auction_precision_lathe_head'
  - 'xiaowo_auction_container'
notes: '价格 5700,占 2×2 格;类型 MODULE 与 MACHINE,tier 1;原生模板 junk,没有模块加成,不可堆叠、单位 1(据 AuctionExclusiveCatalog.cs:218;AuctionExclusiveSpec.cs:27;AuctionExclusiveFactory.cs:147-148)。'
---
