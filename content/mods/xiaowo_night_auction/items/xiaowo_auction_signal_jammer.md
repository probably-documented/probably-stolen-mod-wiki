---
item_id: 'xiaowo_auction_signal_jammer'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍黑市掮客:同时带 CONTRABAND_ITEM_TAG 与 MODULE,两条都在违禁品商的收购标签里;2100 属于入门价,适合配着别的违禁货一起出'
    source: '据 AuctionMerchants.cs:112-118,127-138,196-205;AuctionMerchantRules.cs:42-51'
  - type: 'trade'
    text: '当赠礼交给黑市掮客时按 2100 计入累计额:两件 4200 到熟客(+3%),五件 10500 到合作(+6%),十二件 25200 才到核心伙伴'
    source: '据 AuctionMerchantRelations.cs:155-175,197-236;AuctionMerchantRules.cs:7-40,62-69'
  - type: 'limit'
    text: '类型是 MODULE,但不在可安装的两件模块里,没有 MODULE_TAG 与槽位回调;也没有任何屏蔽或干扰事件的逻辑,拖到设备槽、当道具用都不会生效'
    source: '据 AuctionItemLinkRules.cs:60-67;AuctionItemLinks.cs:105-108,309-316;AuctionExclusiveSpec.cs:27'
  - type: 'story'
    text: '持有即记入藏品收集册的违禁品栏,集齐该分类领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,83-117'
sources:
  - source: '夜拍集装箱'
    detail: '违禁品箱的 tier 1 候选,三档会场都能出;2100 在新手场落进权重 5 的稀档,中级场是权重 20,高级场是权重 60,是违禁品箱里偏常见的凑价值货(据 AuctionLootRules.cs:11-26,44-47;AuctionCatalog.cs:240-280)'
related:
  - 'xiaowo_auction_black_decoder'
  - 'xiaowo_auction_record_scrambler'
  - 'xiaowo_auction_smuggling_route_drive'
  - 'xiaowo_auction_cipher_ledger'
  - 'xiaowo_auction_container'
notes: '价格 2100,占 2×2 格;类型 CONTRABAND_ITEM_TAG 与 MODULE,tier 1 只带 CONTRABAND_LEVEL_MID(据 AuctionNewItems.cs:32;AuctionExclusiveFactory.cs:19-30);原生模板 junk,不可堆叠、单位数量 1(据 AuctionExclusiveFactory.cs:147-148)。'
---
