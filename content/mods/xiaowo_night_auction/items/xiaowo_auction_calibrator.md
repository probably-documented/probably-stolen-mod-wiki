---
item_id: 'xiaowo_auction_calibrator'
mod: 'xiaowo_night_auction'
usage:
  - type: 'drag-target'
    text: '拖到已卡住的模组上(带 MODULE_TAG 与 MODULE_STUCK_TAG、且为己有)解除卡住;每成功一次扣 1 点充能,充能归零时本件销毁,失败或拖到未卡住的模组上不消耗'
    source: '据 AuctionItemLinks.cs:318-343;AuctionItemLinkRules.cs:8-14,117'
  - type: 'sell'
    text: '卖给夜拍工程承包商时按剩余充能折价:价值 = 2500 × 剩余次数 / 3,剩 2/1/0 次时分别是 1666/833/0,0 次的会被直接销毁'
    source: '据 AuctionItemLinkRules.cs:69-72;AuctionItemLinks.cs:41-64;AuctionExclusiveFactory.cs:143-146,265-268'
  - type: 'limit'
    text: '只解卡,不修理、不校准正常模组:目标必须带 MODULE_STUCK_TAG,维修受损模组要用电子零件那三件材料'
    source: '据 AuctionItemLinks.cs:309-325;AuctionItemLinkRules.cs:112-117'
  - type: 'story'
    text: '持有即记入藏品收集册的工程栏,集齐工程分类领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,93-117'
sources:
  - source: '夜拍集装箱'
    detail: '工程箱的候选货物(tier 1),三档会场都进池;箱内货物按目标价值抽选,本件 2500 的货值属于中等,往往出现在中高档箱子里(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:37-137)'
related:
  - 'xiaowo_auction_bearing_set'
  - 'xiaowo_auction_braided_cable'
  - 'xiaowo_auction_induction_sensor'
  - 'xiaowo_auction_quantum_controller'
  - 'xiaowo_auction_container'
notes: '满充能价格 2500,占 2×2 格;类型 TOOL,tier 1;开局自带 3 次充能,存进标签 XIAOWO_CALIBRATOR_CHARGES(据 AuctionItemLinks.cs:119-122,293-298);不可堆叠(据 AuctionExclusiveFactory.cs:147-148);原生模板为原版电子零件。'
---
