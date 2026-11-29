---
item_id: 'xiaowo_auction_century_vintage'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍藏品经纪:本件是奢侈品栏里价值最高的 tier 1 货物,商人按 LUXURY_ITEM 标签直接收,收购价随赠礼累计额上浮 0/3/6/10%,对应累计 0/3000/10000/25000¢'
    source: '据 AuctionMerchants.cs:185-205;AuctionMerchantRules.cs:7-40;AuctionMerchantRelations.cs:109-138'
  - type: 'trade'
    text: '把本件当赠礼放上交易台交给藏品经纪,按现值 10000 计入累计额,一件就从新客跳到合作伙伴档(+6%);赠礼会被销毁,等于用一瓶酒换长期收购折扣'
    source: '据 AuctionMerchantRelations.cs:155-180,197-268;AuctionMerchantRules.cs:7-40'
  - type: 'limit'
    text: '带 ALCOHOL 与 WINE_CONTAINER_TAG,却没有原生饮用模板(模板是 junk),不能像琥珀珍藏啤酒那样双击喝掉;这两个标签只决定它被奢侈品箱抽中、被酒类收购口径接受'
    source: '据 AuctionExclusiveCatalog.cs:205;AuctionExclusiveSpec.cs:27;AuctionNewItems.cs:22;AuctionExclusiveFactory.cs:108-123;AuctionCatalog.cs:467-477'
  - type: 'story'
    text: '持有即记入藏品收集册的奢侈品栏;该栏共 17 件,集齐在名片菜单领 2000¢,四类全齐再领 5000¢'
    source: '据 AuctionCollection.cs:26-36,93-117;AuctionExclusiveCatalog.cs:243-246'
sources:
  - source: '夜拍集装箱'
    detail: '奢侈品箱的 tier 1 候选货物,三档会场都能进池;价值 10000 让它按场次落到不同稀少档:新手场最稀(权重 1),中级场 5,高级场 20,所以高级场反而更容易见到。货物按箱子目标价值与主类别比例(平时 80%,分类专场 90%)抽选,没有固定掉落率(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:13-26,37-115,150-154;AuctionNightMarketRules.cs:114-121)'
related:
  - 'xiaowo_auction_crystal_wine_set'
  - 'xiaowo_auction_amber_reserve'
  - 'xiaowo_auction_micro_engraving'
  - 'xiaowo_auction_colony_painting'
  - 'xiaowo_auction_container'
notes: '价格 10000,占 2×2 格;类型 LUXURY_ITEM 与 ALCOHOL,标签另带 WINE_CONTAINER_TAG,tier 1;原生模板 junk,单位数量 1 且不可堆叠(据 AuctionExclusiveCatalog.cs:205,248-289;AuctionExclusiveFactory.cs:147-148)。'
---
