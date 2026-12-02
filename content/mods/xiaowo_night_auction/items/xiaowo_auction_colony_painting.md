---
item_id: 'xiaowo_auction_colony_painting'
mod: 'xiaowo_night_auction'
usage:
  - type: 'showcase'
    text: '放进店铺橱窗额外加 3 点吸引力,取出即失效;同款不叠加,画、音乐盒、奖杯三款合计上限 15 点(3+5+8 正好被压到 15),固定加成在特性倍率之后计算'
    source: '据 AuctionItemLinkRules.cs:74-97,120-125;AuctionItemLinks.cs:346-370'
  - type: 'sell'
    text: '卖给夜拍藏品经纪:5800 的货值在新手场是偏贵的奢侈品,单件赠礼能到熟客线(+3%),但不足以直接跳到合作档'
    source: '据 AuctionMerchants.cs:185-205;AuctionMerchantRules.cs:7-40;AuctionMerchantRelations.cs:109-138'
  - type: 'story'
    text: '持有即记入藏品收集册的奢侈品栏;该栏共 17 件,集齐领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,93-117;AuctionExclusiveCatalog.cs:243-246'
sources:
  - source: '夜拍集装箱'
    detail: '奢侈品箱的 tier 1 候选货物,三档会场都进池;5800 在新手场是第 4 档(权重 5),中级与高级场升到第 3 档(20);3×2 的占地是奢侈品里较宽的一件(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:13-26,37-115)'
related:
  - 'xiaowo_auction_gilt_music_box'
  - 'xiaowo_auction_platinum_trophy'
  - 'xiaowo_auction_micro_engraving'
  - 'xiaowo_auction_century_vintage'
  - 'xiaowo_auction_container'
notes: '价格 5800,占 3×2 格;类型 LUXURY_ITEM,展示加成为 3;原生模板 junk,不可堆叠、单位 1(据 AuctionNewItems.cs:25;AuctionItemLinkRules.cs:74-82;AuctionExclusiveFactory.cs:147-148)。'
---
