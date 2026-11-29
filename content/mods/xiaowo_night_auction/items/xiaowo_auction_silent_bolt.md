---
item_id: 'xiaowo_auction_silent_bolt'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍黑市掮客:WEAPON 在违禁品商的收购标签里,本件也在收购 id 清单;2700 单件差一点到 3000 的熟客线,通常两件一起卖'
    source: '据 AuctionMerchants.cs:112-118,127-138,196-205;AuctionMerchantRules.cs:7-51'
  - type: 'trade'
    text: '当赠礼交给黑市掮客时按 2700 计入累计额:两件 5400 到熟客(+3%),四件 10800 到合作(+6%),十件 27000 越过 25000 到核心伙伴'
    source: '据 AuctionMerchantRelations.cs:155-175,197-236;AuctionMerchantRules.cs:7-51,62-69'
  - type: 'limit'
    text: '类型是 WEAPON,但没有 FIREARM 标签,原生模板是 junk:装不到任何枪上,也没有消音或降噪数值;它只是被当作违禁枪机组件转手的货'
    source: '据 AuctionExclusiveCatalog.cs:209;AuctionItemLinkRules.cs:22-45;AuctionExclusiveSpec.cs:27'
  - type: 'story'
    text: '持有即记入藏品收集册的违禁品栏,集齐该分类领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,83-117'
sources:
  - source: '夜拍集装箱'
    detail: '违禁品箱的 tier 1 候选,三档会场都能出;2700 在新手场是权重 5 的稀档,中级场是权重 20,高级场(分档线 500/3000/10000)刚好还在 60 的常见档,是三档会场里分布最均匀的违禁货之一(据 AuctionLootRules.cs:11-26,44-47;AuctionCatalog.cs:240-280)'
related:
  - 'xiaowo_auction_sealed_illegal_ammo'
  - 'xiaowo_auction_outlaw_suppressor'
  - 'xiaowo_auction_coilgun'
  - 'xiaowo_auction_clone_electrode'
  - 'xiaowo_auction_container'
notes: '价格 2700,占 2×2 格;类型 CONTRABAND_ITEM_TAG 与 WEAPON,tier 1 因此只带 CONTRABAND_LEVEL_MID(据 AuctionExclusiveCatalog.cs:209;AuctionExclusiveFactory.cs:19-30);原生模板 junk,不可堆叠、单位数量 1(据 AuctionExclusiveFactory.cs:147-148)。'
---
