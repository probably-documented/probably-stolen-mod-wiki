---
item_id: 'xiaowo_auction_fabricator_core'
mod: 'xiaowo_night_auction'
usage:
  - type: 'use'
    text: '拖进原版兼容的模组槽安装,提供 15% 品质加成;安装回调、槽位限制、磨损与拆卸全部沿用原生 system_module_quality 模板,装上之后仍按原版模组的维修与取用规则走'
    source: '据 AuctionItemLinkRules.cs:10,16,38-39,118;AuctionItemLinks.cs:90-95,139-191;AuctionExclusiveCatalog.cs:219'
  - type: 'sell'
    text: '卖给夜拍工程承包商:本件同时带 MODULE 与 MODULE_TAG,落在工程商人的收购标签里,8500 的货值也高于工程箱里的大多数散货;收购价按赠礼累计额上浮,最高 +10%'
    source: '据 AuctionMerchants.cs:132-138,196-205;AuctionMerchantRules.cs:7-40;AuctionMerchantRelations.cs:109-138'
  - type: 'trade'
    text: '当赠礼交给工程承包商时按 8500 计入累计额,两件越过 10000 的合作档(+6%),三件直达 25000 的核心伙伴(+10% 收购,预算 200000);赠出即销毁,装在槽里的模组要先拆下来'
    source: '据 AuctionMerchantRelations.cs:155-170,197-236;AuctionMerchantRules.cs:7-51,62-69'
  - type: 'drag-target'
    text: '受损后可以拖电子零件维修:陶瓷保险芯、屏蔽编织线束、高密度轴承组都能作用于带 MODULE_TAG 的它,条件、成功率和消耗沿用原版电子零件;卡住不动时则要用工业校准仪解卡'
    source: '据 AuctionItemLinks.cs:309-343;AuctionItemLinkRules.cs:47-58,112-117'
sources:
  - source: '夜拍集装箱'
    detail: '工程箱的候选货物(tier 1),三档会场都进池;但 8500 的货值在 tier 1 里偏高,通常只在目标价值够高的工程箱里才被抽中,小箱子往往抽到更便宜的轴承与线束(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:37-137;AuctionNightMarketRules.cs:114-121)'
related:
  - 'xiaowo_auction_quantum_controller'
  - 'xiaowo_auction_control_core'
  - 'xiaowo_auction_calibrator'
  - 'xiaowo_auction_container'
notes: '价格 8500,占 2×2 格;类型 MODULE,tier 1;可安装模块只有本件与量子同步控制板两件(据 AuctionItemLinkRules.cs:60-67);品质加成写进 BONUS_PERCENTAGE_QUALITY_INT,性能与效率加成都是 0(据 AuctionItemLinks.cs:172-174);不可堆叠(据 AuctionExclusiveFactory.cs:147-148);原生模板为原版品质模组。'
---
