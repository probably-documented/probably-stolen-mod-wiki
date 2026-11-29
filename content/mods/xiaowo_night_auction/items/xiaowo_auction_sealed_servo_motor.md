---
item_id: 'xiaowo_auction_sealed_servo_motor'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍工程承包商:MATERIAL 在工程商的收购标签里;4600 单件就越过 3000 的熟客线,是工程箱里最容易把关系往上推的散货'
    source: '据 AuctionMerchants.cs:112-118,127-138,196-205;AuctionMerchantRules.cs:7-51'
  - type: 'trade'
    text: '当赠礼交给工程承包商时按 4600 计入累计额:一件到熟客(+3%),三件 13800 到合作(+6%),六件 27600 到核心伙伴(+10%)'
    source: '据 AuctionMerchantRelations.cs:155-175,197-236;AuctionMerchantRules.cs:7-51,62-69'
  - type: 'limit'
    text: '名字像零件、类型也是 MATERIAL,但维修只认陶瓷保险芯、屏蔽编织线束、高密度轴承组三件:把它拖到受损模组上没有反应,原生模板 junk 也没有其它用途'
    source: '据 AuctionItemLinkRules.cs:47-58;AuctionItemLinks.cs:309-316;AuctionExclusiveSpec.cs:27'
  - type: 'story'
    text: '持有即记入藏品收集册的工程栏,集齐该分类领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,83-117'
sources:
  - source: '夜拍集装箱'
    detail: '工程箱的 tier 1 候选,三档会场都能出;4600 在新手场是权重 5 的稀档(越过 1000),在中级场与高级场都是权重 20 的第二档,因此更多见于中高档会场(据 AuctionLootRules.cs:11-26,44-47;AuctionCatalog.cs:240-280)'
related:
  - 'xiaowo_auction_hydraulic_coupling'
  - 'xiaowo_auction_precision_gears'
  - 'xiaowo_auction_coolant_cartridge'
  - 'xiaowo_auction_induction_sensor'
  - 'xiaowo_auction_container'
notes: '价格 4600,占 2×3 格;类型 MATERIAL,tier 1(据 AuctionNewItems.cs:45);原生模板 junk;不可堆叠、单位数量 1(据 AuctionExclusiveFactory.cs:147-148)。'
---
