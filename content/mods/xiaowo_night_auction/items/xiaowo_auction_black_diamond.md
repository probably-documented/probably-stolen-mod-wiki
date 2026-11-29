---
item_id: 'xiaowo_auction_black_diamond'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍藏品经纪:奢侈品商人把本件列入收购 id 清单,68000 的货值配上最高 10% 的收购加成,单件就能吃掉商人一批预算的相当一部分'
    source: '据 AuctionMerchants.cs:132-138,196-205;AuctionMerchantRules.cs:7-51;AuctionMerchantRelations.cs:109-138'
  - type: 'trade'
    text: '当赠礼送出可按 68000 计入累计额,一件直达核心伙伴(+10% 收购,到访预算 200000);代价是这件货本身被销毁,只在需要长期抬价时才划算'
    source: '据 AuctionMerchantRelations.cs:155-170,220-236;AuctionMerchantRules.cs:7-18,31-51'
  - type: 'showcase'
    text: '放进橱窗不增加店铺吸引力:有固定加成的藏品只有殖民时代风景画、鎏金机械音乐盒、星际赛事白金奖杯三件,合计上限 15 点'
    source: '据 AuctionItemLinkRules.cs:74-97;AuctionItemLinks.cs:346-370'
  - type: 'story'
    text: '持有即记入藏品收集册的奢侈品栏,集齐该分类领 2000¢,全册领 5000¢'
    source: '据 AuctionCollection.cs:26-36,93-117'
sources:
  - source: '夜拍集装箱'
    detail: '奢侈品箱的候选货物(tier 3),只有高级场的箱子能出;箱内货物按目标价值抽选,本件的 68000 是全 mod 最高货值,只有在高质量且目标价值足够高的箱子里才会被抽中(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:13-26,37-137)'
related:
  - 'xiaowo_auction_imperial_diadem'
  - 'xiaowo_auction_herald_signet'
  - 'xiaowo_auction_platinum_trophy'
  - 'xiaowo_auction_container'
notes: '价格 68000,占 2×2 格;类型 LUXURY_ITEM,tier 3;纹章蓝宝石印戒与旧帝国星辉冠冕都借用它的贴图作图标(据 AuctionNewItems.cs:26,28);不可堆叠(据 AuctionExclusiveFactory.cs:147-148)。'
---
