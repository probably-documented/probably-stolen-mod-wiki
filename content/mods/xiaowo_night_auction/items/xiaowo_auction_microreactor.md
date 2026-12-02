---
item_id: 'xiaowo_auction_microreactor'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍工程承包商:本件同时带 MODULE 与 MACHINE,两条都在工程商人的收购标签清单里,29000 的货值一次占掉未建立合作时 10 万预算的近三成'
    source: '据 AuctionMerchants.cs:127-138,196-205;AuctionMerchantRules.cs:42-51'
  - type: 'trade'
    text: '当赠礼送出时按 29000 计入工程累计额,一件直接越过 25000 的核心伙伴线(+10% 收购,到访预算 200000);工程类关系要堆到这一档,拿它当礼物是最省事的一条'
    source: '据 AuctionMerchantRelations.cs:155-170,197-270;AuctionMerchantRules.cs:7-51'
  - type: 'limit'
    text: '标签写成 MODULE、MACHINE、STANDARD_MACHINE_TAG,但本 mod 的模组逻辑只认自校准制造核心与量子同步控制板:它没有 MODULE_TAG,不复制原版模组的安装、磨损回调,既装不进设备槽,也不能被三件维修材料拖去修理'
    source: '据 AuctionExclusiveCatalog.cs:220,275-289;AuctionItemLinkRules.cs:60-67;AuctionItemLinks.cs:138-191'
  - type: 'story'
    text: '持有即记入藏品收集册的工程栏;该栏 17 件,集齐领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,83-117'
sources:
  - source: '夜拍集装箱'
    detail: '工程箱的候选货物(tier 2),只有中级场与高级场的箱子能出;29000 超过中级场的 20000 阈值,在中级场落进抽货权重 1 的最稀档,到高级场(阈值 10000/40000)是权重 5 的档,所以它主要出现在高级场(据 AuctionCatalog.cs:240-280,300-311;AuctionLootRules.cs:13-26,37-137)'
related:
  - 'xiaowo_auction_control_core'
  - 'xiaowo_auction_fabricator_core'
  - 'xiaowo_auction_quantum_controller'
  - 'xiaowo_auction_zero_point'
  - 'xiaowo_auction_container'
notes: '价格 29000,占 2×2 格;类型 MODULE 与 MACHINE,tier 2,原生模板 junk;STANDARD_MACHINE_TAG 也开着(据 AuctionExclusiveCatalog.cs:220,275-289);不可堆叠、单位数量为 1(据 AuctionExclusiveFactory.cs:147-148)。'
---
