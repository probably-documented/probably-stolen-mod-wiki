---
item_id: 'xiaowo_auction_sealed_illegal_ammo'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍黑市掮客:WEAPON 在违禁品商的收购标签里,本件也在收购 id 清单;1050 是全套违禁货里最便宜的一档,常被当成凑单与清空库存的散货'
    source: '据 AuctionMerchants.cs:112-118,127-138,196-205;AuctionMerchantRules.cs:42-51'
  - type: 'trade'
    text: '当赠礼交给黑市掮客时按 1050 计入累计额:三件越过 3000 熟客线(+3%),十件到 10000 合作档(+6%),二十四件才到 25000 的核心伙伴'
    source: '据 AuctionMerchantRelations.cs:155-175,197-236;AuctionMerchantRules.cs:7-40,62-69'
  - type: 'limit'
    text: '类型是 WEAPON,但没有 FIREARM 标签,原生模板又是 junk:它不能给任何枪供弹,也没有弹道或伤害数据,只是一份被抹掉查封编号的样本'
    source: '据 AuctionNewItems.cs:31;AuctionItemLinkRules.cs:22-45;AuctionExclusiveSpec.cs:27'
  - type: 'story'
    text: '持有即记入藏品收集册的违禁品栏,集齐该分类领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,83-117'
sources:
  - source: '夜拍集装箱'
    detail: '违禁品箱的 tier 1 候选,三档会场都能出;1050 在新手场刚越过 1000 的分档线,落进权重 5 的稀档,到中级场是权重 20,高级场是权重 60,越往高档会场越常见(据 AuctionLootRules.cs:11-26,44-47;AuctionCatalog.cs:240-280)'
related:
  - 'xiaowo_auction_silent_bolt'
  - 'xiaowo_auction_outlaw_suppressor'
  - 'xiaowo_auction_clone_electrode'
  - 'xiaowo_auction_coilgun'
  - 'xiaowo_auction_container'
notes: '价格 1050,占 1×2 格;类型 WEAPON,tier 1,因此只带 CONTRABAND_LEVEL_MID(据 AuctionNewItems.cs:31;AuctionExclusiveFactory.cs:19-30);原生模板 junk,不可堆叠、单位数量 1(据 AuctionExclusiveFactory.cs:147-148)。'
---
