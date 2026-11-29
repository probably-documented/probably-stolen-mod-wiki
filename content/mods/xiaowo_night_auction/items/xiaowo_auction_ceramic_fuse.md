---
item_id: 'xiaowo_auction_ceramic_fuse'
mod: 'xiaowo_night_auction'
usage:
  - type: 'drag-target'
    text: '拖到受损模组(带 MODULE_TAG)或模组提取器 module_extractor 上维修;能否拖、成功率和扣件规则全走原版电子零件 common_electronic,本件与目标都要为己有,不能拿来修自己'
    source: '据 AuctionItemLinks.cs:309-316;AuctionItemLinkRules.cs:31-35,47-58,112-115'
  - type: 'limit'
    text: '只用于模组维修;源码在描述里明确写不用于其它设备升级,模组卡住也归校准仪管,不是保险芯的活'
    source: '据 AuctionItemLinkRules.cs:112-115;AuctionItemLinks.cs:318-325'
  - type: 'sell'
    text: '卖给夜拍工程承包商:80 的货值让它成为三件维修材料里最便宜的一件,商人收 MATERIAL 并按赠礼累计额上浮 0/3/6/10%'
    source: '据 AuctionMerchants.cs:185-205;AuctionMerchantRules.cs:7-40;AuctionMerchantRelations.cs:109-138'
  - type: 'story'
    text: '持有即记入藏品收集册的工程栏;该栏共 17 件,集齐领 2000¢,全册再领 5000¢'
    source: '据 AuctionCollection.cs:26-36,93-117;AuctionExclusiveCatalog.cs:243-246'
sources:
  - source: '夜拍集装箱'
    detail: '工程箱的 tier 1 候选货物,三档会场都进池;80 的货值在新手场落到第 2 档(权重 60),中级与高级场落到最低档(14),所以新手场的小箱子最容易开出来(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:13-26,150-154;AuctionRules.cs:75-83)'
related:
  - 'xiaowo_auction_braided_cable'
  - 'xiaowo_auction_bearing_set'
  - 'xiaowo_auction_calibrator'
  - 'xiaowo_auction_coolant_cartridge'
  - 'xiaowo_auction_container'
notes: '价格 80,占 1×1 格;类型 MATERIAL,原生模板为原版电子零件 common_electronic(据 AuctionItemLinkRules.cs:31-35);单位数量 1、不可堆叠(据 AuctionExclusiveFactory.cs:147-148);比编织线束便宜 110,比轴承组便宜 1020。'
---
