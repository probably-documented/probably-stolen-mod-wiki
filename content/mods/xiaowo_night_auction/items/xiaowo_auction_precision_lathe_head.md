---
item_id: 'xiaowo_auction_precision_lathe_head'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍工程承包商:工程商人的收购标签含 MACHINE 与 STANDARD_MACHINE_TAG,本件又被单独列进收购 id 清单;11000 的货值在未建立合作时的 10 万预算里占一成多,单件就够撑起一轮清货'
    source: '据 AuctionMerchants.cs:112-118,127-138,196-205;AuctionMerchantRules.cs:42-51'
  - type: 'trade'
    text: '当赠礼交给工程承包商时按 11000 计入累计额,一件就越过 10000 的合作档(+6% 收购);要凑到 25000 的核心伙伴还得再送两件同价位货,赠出即销毁'
    source: '据 AuctionMerchantRelations.cs:155-175,197-236;AuctionMerchantRules.cs:7-40,62-69'
  - type: 'limit'
    text: '类型是 MACHINE、也带 STANDARD_MACHINE_TAG,但原生模板是 junk:本 mod 只给自校准制造核心与量子同步控制板接原版模组回调,本件没有 MODULE_TAG,装不进设备槽,也不在三件维修材料的作用目标里'
    source: '据 AuctionItemLinkRules.cs:22-45,60-67;AuctionItemLinks.cs:79-123,309-316;AuctionExclusiveSpec.cs:27'
  - type: 'story'
    text: '持有即记入藏品收集册的工程栏;工程栏共 17 件,集齐领 2000¢,全册 68 件集齐领 5000¢'
    source: '据 AuctionCollection.cs:26-36,83-117;AuctionExclusiveCatalog.cs:243-246'
sources:
  - source: '夜拍集装箱'
    detail: '工程箱的 tier 2 货物,新手场货池只到 tier 1,所以它只出现在中级场与高级场;11000 未越过中级场 20000、高级场 40000 的分档线,在两个会场都落在权重 5 的稀档,上方还有权重 1 的更高一档(据 AuctionLootRules.cs:11-26,44-47,150-154;AuctionCatalog.cs:240-280)'
related:
  - 'xiaowo_auction_control_core'
  - 'xiaowo_auction_quantum_controller'
  - 'xiaowo_auction_sealed_servo_motor'
  - 'xiaowo_auction_precision_gears'
  - 'xiaowo_auction_container'
notes: '价格 11000,占 3×2 格;类型 MACHINE 并带 STANDARD_MACHINE_TAG(据 AuctionNewItems.cs:46);tier 2,原生模板 junk,没有安装或维修回调;不可堆叠、单位数量 1(据 AuctionExclusiveFactory.cs:147-148)。'
---
