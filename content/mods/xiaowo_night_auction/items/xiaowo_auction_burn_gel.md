---
item_id: 'xiaowo_auction_burn_gel'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍医疗采购员:医疗商人按分类收下本件,收购价随赠礼累计额上浮 0/3/6/10%;260 的货值适合开张初期凑单'
    source: '据 AuctionMerchants.cs:132-138,196-205;AuctionMerchantRules.cs:7-40;AuctionMerchantRelations.cs:109-138'
  - type: 'trade'
    text: '当赠礼送出时按 260 计入累计额,要凑满 3000 的熟客线得送十来件;赠出即销毁,不退回'
    source: '据 AuctionMerchantRelations.cs:155-170,220-236;AuctionMerchantRules.cs:7-18,62-69'
  - type: 'limit'
    text: '只是冷敷凝胶,没有治疗、降温或止痛效果:原生模板是 junk,双击无反应,不能当绷带或药品使用'
    source: '据 AuctionNewItems.cs:10;AuctionExclusiveSpec.cs:27;AuctionExclusiveFactory.cs:108-123'
  - type: 'story'
    text: '持有即记入藏品收集册的医疗栏,集齐医疗分类领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,93-117'
sources:
  - source: '夜拍集装箱'
    detail: '医疗箱的候选货物(tier 1),三档会场都可能开出;箱内货物按目标价值抽选,低价医疗货常被用来补足箱子货值(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:37-137)'
related:
  - 'xiaowo_auction_sterile_gauze'
  - 'xiaowo_auction_field_dressing'
  - 'xiaowo_auction_hemostatic_foam'
  - 'xiaowo_auction_diagnostic_probe'
  - 'xiaowo_auction_container'
notes: '价格 260,占 1×2 格;类型 MEDICAL,tier 1;不可堆叠(据 AuctionExclusiveFactory.cs:147-148);图标借用应急神经修复剂的贴图(据 AuctionNewItems.cs:10)。'
---
