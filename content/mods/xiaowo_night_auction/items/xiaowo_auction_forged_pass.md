---
item_id: 'xiaowo_auction_forged_pass'
mod: 'xiaowo_night_auction'
usage:
  - type: 'drag-target'
    text: '拖到原版钥匙卡锁箱上开锁,每成功开一次扣 1 次充能,剩 0 次立刻销毁;只能开当前上锁、有锁标识且不是自己的箱子,已解锁或没上锁的容器不认它'
    source: '据 AuctionForgedPass.cs:36-48,78-90;AuctionForgedPassOpenPatch.cs:8-33;AuctionForgedPassCanTargetPatch.cs:8-16'
  - type: 'sell'
    text: '卖给夜拍黑市掮客时按剩余次数折价:价值 = 1300 × 剩余次数 / 10,满 10 次才值 1300,剩 5 次 650,剩 1 次 130;商人收购清单里单列了本件 id,折价后照样收'
    source: '据 AuctionForgedPass.cs:45-48;AuctionExclusiveFactory.cs:143-146,261-264;AuctionMerchants.cs:132-138'
  - type: 'trade'
    text: '当赠礼交给黑市掮客时按当前折后价值计入累计额,满次也只有 1300,一件到不了 3000 的熟客线,通常要配合别的违禁品一起送'
    source: '据 AuctionMerchantRelations.cs:155-175,197-236;AuctionForgedPass.cs:45-48'
  - type: 'story'
    text: '持有即记入藏品收集册的违禁品栏,集齐该分类领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,93-117'
sources:
  - source: '夜拍集装箱'
    detail: '违禁品箱的候选货物(tier 1),三档会场都能出;箱子送到店里开箱取出时保有 10 次充能,不是自带的开锁次数随箱型变化(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:37-137;AuctionForgedPass.cs:50-56;AuctionController.cs:1926-1975)'
related:
  - 'xiaowo_auction_cloned_service_card'
  - 'xiaowo_auction_spoof_entry_strip'
  - 'xiaowo_auction_master_key'
  - 'xiaowo_auction_container'
notes: '价格 1300(满 10 次时的货值),占 2×2 格;类型 ACCESS_CARD,tier 1,但伪造芯片按规则直接记为 CONTRABAND_LEVEL_HIGH 而不是 MID(据 AuctionExclusiveFactory.cs:19-30);充能存在 XIAOWO_FORGED_PASS_CHARGES,范围 0 到 10(据 AuctionForgedPass.cs:9-11,20-34);不可堆叠(据 AuctionExclusiveFactory.cs:147-148);开锁回调借用原版指令钥匙卡(据 AuctionForgedPass.cs:58-75)。'
---
