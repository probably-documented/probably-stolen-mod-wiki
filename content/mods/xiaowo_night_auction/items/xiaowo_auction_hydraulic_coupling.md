---
item_id: 'xiaowo_auction_hydraulic_coupling'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍工程承包商:本件带 MATERIAL 标签,工程商人的收购标签清单里就有它,800 的货值再按累计赠礼上浮 0/3/6/10%;单价低,适合当清库存的填充货'
    source: '据 AuctionMerchants.cs:127-138,196-205;AuctionMerchantRules.cs:31-51'
  - type: 'order'
    text: '接工程类采购委托时一件只算 1 件进度(普通单要 3-5 件、每件均价至少 100¢);第 3、6、9…周出现的「指定 1 件一级物品」单会在工程类 12 件一级货里随机点名,本件是其中一件,被点到时要卖 1 件给工程承包商才算完成'
    source: '据 AuctionCommissions.cs:34-40;AuctionOrderRules.cs:52-60'
  - type: 'limit'
    text: '和可维修材料同族但不在名单里:能拖到受损模组或模组提取器上修的只有陶瓷保险芯、屏蔽编织线束、高密度轴承组三件,本件拖不动任何东西,源码也没有用它当材料的配方或管线交互'
    source: '据 AuctionItemLinkRules.cs:47-58,109-116;AuctionExclusiveCatalog.cs:248-289'
  - type: 'story'
    text: '持有即记入藏品收集册的工程栏;该栏 17 件,集齐领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,83-117'
sources:
  - source: '夜拍集装箱'
    detail: '工程箱的候选货物(tier 1),三档会场都进池;800 的货值在新手场(阈值 50/250/1000/6000)落在抽货权重 20 的档,在中级场与高级场(阈值 150/1000、500/3000)都落在权重 60 的档,是三档里最容易遇到的价位(据 AuctionCatalog.cs:240-280,300-311;AuctionLootRules.cs:13-26,37-137;AuctionNightMarketRules.cs:114-121)'
related:
  - 'xiaowo_auction_precision_gears'
  - 'xiaowo_auction_bearing_set'
  - 'xiaowo_auction_coolant_cartridge'
  - 'xiaowo_auction_induction_sensor'
  - 'xiaowo_auction_container'
notes: '价格 800,占 1×2 格;类型 MATERIAL,tier 1,原生模板 junk;不可堆叠、单位数量为 1(据 AuctionNewItems.cs:42;AuctionExclusiveSpec.cs:21-27;AuctionExclusiveFactory.cs:147-148);当赠礼送出按 800 计入工程累计额,单件到不了 3000 的熟客线,要 4 件(3200)才刚过线。'
---
