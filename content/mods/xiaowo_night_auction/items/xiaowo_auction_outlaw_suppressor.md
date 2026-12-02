---
item_id: 'xiaowo_auction_outlaw_suppressor'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍黑市掮客:靠 WEAPON 类型与 CONTRABAND_ITEM_TAG 进收购清单,4800 单件过熟客线(+3%),赠礼累计到 10000 / 25000 再升到 +6% / +10%'
    source: '据 AuctionMerchants.cs:132-138,196-205;AuctionMerchantRules.cs:7-40;AuctionMerchantRelations.cs:109-138'
  - type: 'trade'
    text: '当赠礼送出按 4800 计入违禁品累计额:三件 14400 进合作伙伴档,六件 28800 到核心伙伴;掮客只收违禁类,把本件送其他采购员不会被接受'
    source: '据 AuctionMerchantRelations.cs:155-170,197-272;AuctionMerchantRules.cs:7-51'
  - type: 'limit'
    text: '名字像枪口配件,实际类型是 WEAPON 而不是 MODULE:没有目标交互或安装回调,拖到枪械上不生效,也不会降低开火噪音;它只是登记为受管制的货物'
    source: '据 AuctionNewItems.cs:34;AuctionExclusiveCatalog.cs:263-273;AuctionExclusiveFactory.cs:138-222'
  - type: 'story'
    text: '持有即记入藏品收集册的违禁品栏,集齐该分类 17 件领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-57,93-117'
sources:
  - source: '夜拍集装箱'
    detail: '违禁品箱的候选货物(tier 1),三档会场都能出;4800 在新手场是第 4 档(权重 5),中级与高级场第 3 档(20);生成时记 CONTRABAND_LEVEL_MID(据 AuctionLootRules.cs:13-26,37-115;AuctionExclusiveFactory.cs:19-30)'
related:
  - 'xiaowo_auction_silent_bolt'
  - 'xiaowo_auction_sealed_illegal_ammo'
  - 'xiaowo_auction_coilgun'
  - 'xiaowo_auction_clone_electrode'
  - 'xiaowo_auction_container'
notes: '价格 4800,占 3×1 格(横放);类型 WEAPON,tier 1,违禁等级 MID;原生模板 junk,不可堆叠、单位 1(据 AuctionNewItems.cs:34;AuctionExclusiveFactory.cs:19-30,147-148)。'
---
