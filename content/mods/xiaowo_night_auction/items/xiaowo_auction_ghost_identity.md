---
item_id: 'xiaowo_auction_ghost_identity'
mod: 'xiaowo_night_auction'
usage:
  - type: 'use'
    text: '在店铺内双击使用并确认:调查进度归零,涉嫌犯罪金额逐笔减半(奇数余额逐笔补 1,总额向下取整),消耗一件;主板必须先放在你自己的库存里,确认框会列出减半前后的金额'
    source: '据 AuctionGhostIdentity.cs:143-201,203-258;GhostIdentityRules.cs:21-51;AuctionGhostIdentityDoubleClickPatch.cs:9-24'
  - type: 'limit'
    text: '有条件限制:证据等级必须小于 100、执法状态为 0,并且已有调查进度或犯罪金额大于 1;已启动的执法处置撤销不了,条件不满足只弹提示,主板不消耗'
    source: '据 AuctionGhostIdentity.cs:113-140;GhostIdentityRules.cs:8-19'
  - type: 'sell'
    text: '卖给夜拍黑市掮客:本件属于违禁品分类,商人收购清单直接列了它的 id,9000 的货值配上最高 10% 的收购加成;用掉一件就少一件,没用的留到犯罪金额攒高再出手更划算'
    source: '据 AuctionMerchants.cs:132-138,196-205;AuctionMerchantRules.cs:7-40;AuctionMerchantRelations.cs:109-138'
  - type: 'story'
    text: '持有即记入藏品收集册的违禁品栏,集齐该分类领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,93-117'
sources:
  - source: '夜拍集装箱'
    detail: '违禁品箱的候选货物(tier 1),三档会场都能出;9000 的货值在 tier 1 违禁品里最高,通常只在目标价值够高的违禁品箱里被抽中(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:37-137;AuctionNightMarketRules.cs:114-121)'
related:
  - 'xiaowo_auction_record_scrambler'
  - 'xiaowo_auction_black_decoder'
  - 'xiaowo_auction_master_key'
  - 'xiaowo_auction_container'
notes: '价格 9000,占 2×2 格;违禁品分类但 itemTypes 为空,没有 ACCESS_CARD、WEAPON 或 MODULE 类型,带 CONTRABAND_ITEM_TAG 且按 tier 1 记为 CONTRABAND_LEVEL_MID(据 AuctionExclusiveCatalog.cs:212,248-289;AuctionExclusiveFactory.cs:19-30);用过的实例会打上 XIAOWO_GHOST_IDENTITY_USED 并销毁(据 AuctionGhostIdentity.cs:233-235);不可堆叠(据 AuctionExclusiveFactory.cs:147-148)。'
---
