---
item_id: 'xiaowo_auction_grav_flywheel'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍工程承包商:本件带 MACHINE 与 STANDARD_MACHINE_TAG,正落在工程商人的收购标签里;55000 的货值配上最高 10% 加成,单件就能吃掉商人一批预算的四分之一以上'
    source: '据 AuctionMerchants.cs:132-138,196-205;AuctionMerchantRules.cs:7-40;AuctionMerchantRelations.cs:109-138'
  - type: 'trade'
    text: '当赠礼交给工程承包商时按 55000 计入累计额,一件直接越过 25000 的核心伙伴线(+10% 收购,预算 200000);到顶后商人不再收赠礼,再送会被拒'
    source: '据 AuctionMerchantRelations.cs:155-170,197-236;AuctionMerchantRules.cs:7-51,62-69'
  - type: 'limit'
    text: '不是能装能用的机器:虽然带 MACHINE 类型,原生模板仍是 junk,没有槽位安装或机器交互回调,双击也不会启动飞轮;它的价值全在货值与收藏'
    source: '据 AuctionNewItems.cs:48;AuctionExclusiveSpec.cs:27;AuctionItemLinks.cs:82-84,105-108'
  - type: 'story'
    text: '持有即记入藏品收集册的工程栏,集齐工程分类领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,93-117'
sources:
  - source: '夜拍集装箱'
    detail: '工程箱的候选货物(tier 3),只有高级场的箱子能进池;55000 已是高级箱目标价值的量级,抽中概率低,属于压箱底的大货(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:13-26,37-137;AuctionNightMarketRules.cs:114-121)'
related:
  - 'xiaowo_auction_zero_point'
  - 'xiaowo_auction_microreactor'
  - 'xiaowo_auction_precision_lathe_head'
  - 'xiaowo_auction_container'
notes: '价格 55000,占 3×3 格;类型 MACHINE,tier 3;标签为 MACHINE 与 STANDARD_MACHINE_TAG,不再带 MATERIAL(据 AuctionNewItems.cs:48,64-68);不可堆叠、单位数量固定为 1(据 AuctionExclusiveFactory.cs:147-148);原生模板为 junk。'
---
