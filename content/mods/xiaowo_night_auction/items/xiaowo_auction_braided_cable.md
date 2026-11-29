---
item_id: 'xiaowo_auction_braided_cable'
mod: 'xiaowo_night_auction'
usage:
  - type: 'drag-target'
    text: '拖到受损模组或模组提取器上维修,条件、成功率与消耗全部照原版电子零件 common_electronic;双方都要为己有,不能拿它修自己'
    source: '据 AuctionItemLinks.cs:309-316;AuctionItemLinkRules.cs:47-58,112-115'
  - type: 'limit'
    text: '只认模组维修,不参与设备升级;同价位的原版线束能做的别的用途,本件按源码只有这一条'
    source: '据 AuctionItemLinkRules.cs:112-115'
  - type: 'sell'
    text: '卖给夜拍工程承包商:本件被列入工程商人的收购 id 清单,190 的货值虽低,但胜在三档会场都能遇到,适合小额周转'
    source: '据 AuctionMerchants.cs:132-138,196-205;AuctionMerchantRules.cs:7-40'
  - type: 'story'
    text: '持有即记入藏品收集册的工程栏,集齐工程分类领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,93-117'
sources:
  - source: '夜拍集装箱'
    detail: '工程箱的候选货物(tier 1),三档会场都进池;新手场的箱子目标价值低,本件这类低价货反而更容易被抽中(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:37-137;AuctionRules.cs:65-83)'
related:
  - 'xiaowo_auction_ceramic_fuse'
  - 'xiaowo_auction_bearing_set'
  - 'xiaowo_auction_calibrator'
  - 'xiaowo_auction_coolant_cartridge'
  - 'xiaowo_auction_container'
notes: '价格 190,占 2×1 格;类型 MATERIAL,原生模板为原版电子零件(据 AuctionItemLinkRules.cs:32-35);不可堆叠(据 AuctionExclusiveFactory.cs:147-148);三件维修材料里最便宜的一件,比陶瓷保险芯贵 110。'
---
