---
item_id: 'xiaowo_auction_blood_filter'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍医疗采购员:医疗商人按分类接受本件,成交价随赠礼累计额上浮 0/3/6/10%;对刚起步的店来说 2400 的货值正好填进医疗商人的常规采购'
    source: '据 AuctionMerchants.cs:132-138,196-205;AuctionMerchantRules.cs:7-40;AuctionMerchantRelations.cs:109-138'
  - type: 'trade'
    text: '当赠礼送出时按现值 2400 计入累计额,一件还不到 3000 的熟客线,需要两件才能让医疗采购员进入 +3% 档;赠出即销毁'
    source: '据 AuctionMerchantRelations.cs:155-170,220-236;AuctionMerchantRules.cs:7-18,62-69'
  - type: 'limit'
    text: '是滤芯但不是可用的医疗道具:双击没有净化、治疗或解毒逻辑,原生模板为 junk,价值只在转售与收集'
    source: '据 AuctionExclusiveSpec.cs:27;AuctionExclusiveCatalog.cs:195;AuctionExclusiveFactory.cs:108-123'
  - type: 'story'
    text: '持有即记入藏品收集册的医疗栏,集齐医疗分类领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,93-117'
sources:
  - source: '夜拍集装箱'
    detail: '医疗箱的候选货物(tier 1),三档会场都能出;箱内货物按目标价值抽选,本件也常作为补足价值的中低价货出现(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:37-137)'
related:
  - 'xiaowo_auction_patient_monitor'
  - 'xiaowo_auction_plasma_cooler'
  - 'xiaowo_auction_organ_case'
  - 'xiaowo_auction_neural_repair'
  - 'xiaowo_auction_container'
notes: '价格 2400,占 2×2 格;类型 MEDICAL,tier 1;不可堆叠、单位数量为 1(据 AuctionExclusiveFactory.cs:147-148);图标走专属图集(据 AuctionExclusiveFactory.cs:203)。'
---
