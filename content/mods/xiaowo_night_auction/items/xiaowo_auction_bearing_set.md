---
item_id: 'xiaowo_auction_bearing_set'
mod: 'xiaowo_night_auction'
usage:
  - type: 'drag-target'
    text: '把它拖到受损模组(带 MODULE_TAG)或模组提取器 module_extractor 上维修;能否拖、成功率和扣件规则都走原版电子零件 common_electronic 的同名回调,本件与目标都必须为己有,且不能对自己用'
    source: '据 AuctionItemLinks.cs:309-316;AuctionItemLinkRules.cs:47-58,112-115'
  - type: 'limit'
    text: '只用于模组维修;源码在描述里明确写不用于其它设备升级,卡住的模组也不归它管,那是校准仪的活'
    source: '据 AuctionItemLinkRules.cs:112-115;AuctionItemLinks.cs:318-343'
  - type: 'sell'
    text: '卖给夜拍工程承包商:工程商人的收购清单包含 MATERIAL 与 TOOL 类,本件被单独列进 id 清单,收购价按赠礼累计额上浮 0/3/6/10%'
    source: '据 AuctionMerchants.cs:132-138,196-205;AuctionMerchantRules.cs:7-40'
  - type: 'story'
    text: '持有即在藏品收集册的工程栏留下记录,集齐工程分类可领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,93-117'
sources:
  - source: '夜拍集装箱'
    detail: '本件是工程箱的候选货物(tier 1),三档会场都进池;箱子按目标价值抽货,拍下后开箱取出,货物池里同时混有原版材料,所以不是每只工程箱都有(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:37-137)'
related:
  - 'xiaowo_auction_braided_cable'
  - 'xiaowo_auction_ceramic_fuse'
  - 'xiaowo_auction_calibrator'
  - 'xiaowo_auction_precision_gears'
  - 'xiaowo_auction_container'
notes: '价格 1100,占 2×2 格;类型 MATERIAL,原生模板为原版电子零件(据 AuctionItemLinkRules.cs:32-35);单位数量固定为 1、不可堆叠(据 AuctionExclusiveFactory.cs:147-148)。'
---
