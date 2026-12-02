---
item_id: 'xiaowo_auction_precision_gears'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍工程承包商:MATERIAL 在工程商的收购标签里,1600 单价偏低但单件就过熟客线(+3%);工程商同时收机器、模组、材料与工具,本件属于垫档货'
    source: '据 AuctionMerchants.cs:132-138,196-205;AuctionMerchantRules.cs:7-40;AuctionMerchantRelations.cs:109-138'
  - type: 'trade'
    text: '当赠礼送出按 1600 计入工程累计额:两件 3200 刚过 3000 熟客线,要七件(11200)才到 10000 的合作伙伴档'
    source: '据 AuctionMerchantRelations.cs:155-170,197-272;AuctionMerchantRules.cs:7-30'
  - type: 'limit'
    text: '不是维修件:能拖去修损坏模组或模组提取器的只有陶瓷保险芯、屏蔽编织线束、高密度轴承组三件;本件没有那条目标回调,拖上去不生效,也不能当模组装进槽'
    source: '据 AuctionItemLinkRules.cs:47-58,112-116;AuctionExclusiveFactory.cs:138-222'
  - type: 'story'
    text: '持有即记入藏品收集册的工程栏,集齐该分类 17 件领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-57,93-117'
sources:
  - source: '夜拍集装箱'
    detail: '工程箱的候选货物(tier 1),三档会场都能出;1600 在新手场是第 4 档(权重 5),中级场第 3 档(20),高级场第 2 档(60),高级场最容易见到(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:13-26,37-115)'
related:
  - 'xiaowo_auction_bearing_set'
  - 'xiaowo_auction_hydraulic_coupling'
  - 'xiaowo_auction_sealed_servo_motor'
  - 'xiaowo_auction_ceramic_fuse'
  - 'xiaowo_auction_container'
notes: '价格 1600,占 2×2 格;类型 MATERIAL,tier 1;原生模板 junk,不能维修也不能安装,不可堆叠、单位 1(据 AuctionNewItems.cs:43;AuctionItemLinkRules.cs:47-67;AuctionExclusiveFactory.cs:147-148)。'
---
