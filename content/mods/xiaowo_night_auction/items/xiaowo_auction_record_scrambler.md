---
item_id: 'xiaowo_auction_record_scrambler'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍黑市掮客:违禁品商人按 CONTRABAND_ITEM_TAG 收购,本件也在收购 id 清单里;14000 的货值在未建立合作时的 10 万预算里占一成四,属于中段主力货'
    source: '据 AuctionMerchants.cs:112-118,127-138,196-205;AuctionMerchantRules.cs:42-51'
  - type: 'trade'
    text: '当赠礼交给黑市掮客时按 14000 计入累计额:一件到合作伙伴(+6%),两件 28000 越过 25000 的核心伙伴线(+10%);赠出即销毁,装不成自用'
    source: '据 AuctionMerchantRelations.cs:155-175,197-236;AuctionMerchantRules.cs:7-40,62-69'
  - type: 'limit'
    text: '类型写着 MODULE,但可安装模块只有自校准制造核心与量子同步控制板两件:本件没有 MODULE_TAG 也没有原版模组回调,拖到设备槽没有反应,同样不在三件维修材料的可作用目标里'
    source: '据 AuctionItemLinkRules.cs:60-67;AuctionItemLinks.cs:105-108,309-316;AuctionExclusiveSpec.cs:27'
  - type: 'story'
    text: '持有即记入藏品收集册的违禁品栏;该栏共 17 件,集齐领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,83-117;AuctionExclusiveCatalog.cs:243-246'
sources:
  - source: '夜拍集装箱'
    detail: '违禁品箱的 tier 2 货物,新手场货池只到 tier 1,抽不到;14000 在中级场与高级场都没越过下一档分档线(20000 与 40000),两处都是权重 5 的档,和其他违禁品及原版违禁货混在同一只箱子里(据 AuctionLootRules.cs:11-26,44-47;AuctionCatalog.cs:240-280)'
related:
  - 'xiaowo_auction_black_decoder'
  - 'xiaowo_auction_signal_jammer'
  - 'xiaowo_auction_biometric_spoofer'
  - 'xiaowo_auction_smuggling_route_drive'
  - 'xiaowo_auction_container'
notes: '价格 14000,占 2×2 格;类型 CONTRABAND_ITEM_TAG 与 MODULE,tier 2 因此带 CONTRABAND_LEVEL_HIGH(据 AuctionNewItems.cs:36;AuctionExclusiveFactory.cs:19-30);原生模板 junk,不可堆叠、单位数量 1(据 AuctionExclusiveFactory.cs:147-148)。'
---
