---
item_id: 'xiaowo_auction_diagnostic_probe'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍医疗采购员:医疗商人按 MEDICAL 分类收下本件,收购价随赠礼累计额上浮 0/3/6/10%;1800 的货值在 100000 的起步预算里很小,适合开张初期把散货一次清掉'
    source: '据 AuctionMerchants.cs:132-138,196-205;AuctionMerchantRules.cs:7-40;AuctionMerchantRelations.cs:109-138'
  - type: 'trade'
    text: '当赠礼送出时按 1800 计入医疗累计额,单件够不到 3000 的熟客线,两件才到 +3%;赠出的本件被销毁,不会退回柜台'
    source: '据 AuctionMerchantRelations.cs:155-170,197-236;AuctionMerchantRules.cs:7-18,62-69'
  - type: 'limit'
    text: '不能当医疗器械用:原生模板是 junk,双击没有检查、诊断、治疗或解毒逻辑;在医疗箱里它是纯转售货,和真正能止伤的止血敷料、军规止血泡沫不是一类'
    source: '据 AuctionNewItems.cs:13;AuctionExclusiveSpec.cs:27;AuctionExclusiveFactory.cs:108-123'
  - type: 'story'
    text: '持有即记入藏品收集册的医疗栏,集齐医疗分类领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,93-117'
sources:
  - source: '夜拍集装箱'
    detail: '医疗箱的候选货物(tier 1),三档会场都能出;箱内货物按目标价值抽选,本件的 1800 低于医疗箱常见的中位货值,多用来把箱子货值补到目标线附近(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:37-137;AuctionNightMarketRules.cs:114-121)'
related:
  - 'xiaowo_auction_patient_monitor'
  - 'xiaowo_auction_plasma_cooler'
  - 'xiaowo_auction_sterile_instruments'
  - 'xiaowo_auction_nano_suture'
  - 'xiaowo_auction_container'
notes: '价格 1800,占 2×1 格;类型 MEDICAL,tier 1;不可堆叠、单位数量固定为 1(据 AuctionExclusiveFactory.cs:147-148);原生模板为 junk,没有使用回调(据 AuctionNewItems.cs:13)。'
---
