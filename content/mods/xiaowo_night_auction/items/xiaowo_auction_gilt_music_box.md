---
item_id: 'xiaowo_auction_gilt_music_box'
mod: 'xiaowo_night_auction'
usage:
  - type: 'showcase'
    text: '放进橱窗时给店铺吸引力 +5,取出立刻失效;同款只算一次,和殖民时代风景画(3)、星际赛事白金奖杯(8)合计封顶 15 点,这 5 点加在特性倍率算完之后'
    source: '据 AuctionItemLinkRules.cs:74-97,120-125;AuctionItemLinks.cs:346-370;AuctionShowcaseAttractionPatch.cs:5-15'
  - type: 'sell'
    text: '卖给夜拍藏品经纪:奢侈品商人按 LUXURY_ITEM 收下本件,收购价随赠礼累计额上浮,最高 +10%;3400 的货值在奢侈品箱里属于中档'
    source: '据 AuctionMerchants.cs:132-138,196-205;AuctionMerchantRules.cs:7-40;AuctionMerchantRelations.cs:109-138'
  - type: 'trade'
    text: '当赠礼送出时按 3400 计入奢侈品累计额,一件刚过 3000 的熟客线(+3%);要进核心伙伴还得累计到 25000,五件以上才够'
    source: '据 AuctionMerchantRelations.cs:155-170,197-236;AuctionMerchantRules.cs:7-51,62-69'
  - type: 'story'
    text: '持有即记入藏品收集册的奢侈品栏,集齐该分类领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,93-117'
sources:
  - source: '夜拍集装箱'
    detail: '奢侈品箱的候选货物(tier 1),三档会场都能进池;箱内货物按目标价值抽选,3400 处在中段,中高档箱子都可能抽到(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:37-137;AuctionNightMarketRules.cs:114-121)'
related:
  - 'xiaowo_auction_colony_painting'
  - 'xiaowo_auction_platinum_trophy'
  - 'xiaowo_auction_orbital_watch'
  - 'xiaowo_auction_container'
notes: '价格 3400,占 2×2 格;类型 LUXURY_ITEM,tier 1;展示加成为固定值 5,只有本件、殖民时代风景画、星际赛事白金奖杯三件带固定加成(据 AuctionItemLinkRules.cs:74-83);不可堆叠(据 AuctionExclusiveFactory.cs:147-148);原生模板为 junk,双击没有音乐或其他效果(据 AuctionNewItems.cs:24)。'
---
