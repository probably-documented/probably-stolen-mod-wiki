---
item_id: 'xiaowo_auction_crystal_wine_set'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍藏品经纪:本件只带 LUXURY_ITEM 标签,正好落在奢侈品商人的收购标签里,收购价再按与该商人的赠礼累计额上浮 0/3/6/10%;4300 的货值在 100000 起步的预算里只占一小块'
    source: '据 AuctionMerchants.cs:132-138,196-205;AuctionMerchantRules.cs:7-40;AuctionMerchantRelations.cs:109-138'
  - type: 'trade'
    text: '当赠礼送出时按 4300 计入奢侈品累计额,一件就跨过 3000 的熟客线(+3% 收购,预算 120000);要升到 25000 的核心伙伴还得再送五件同价位的藏品'
    source: '据 AuctionMerchantRelations.cs:155-170,197-236;AuctionMerchantRules.cs:7-51,62-69'
  - type: 'limit'
    text: '是酒具不是酒:标签里只有 LUXURY_ITEM,没有 ALCOHOL 与 WINE_CONTAINER_TAG,双击不会触发饮用;带酒类标签的是琥珀珍藏啤酒与封存世纪陈酿,拿它当酒类的赠礼或饮品都不成立'
    source: '据 AuctionExclusiveCatalog.cs:203,248-262;AuctionExclusiveSpec.cs:27'
  - type: 'story'
    text: '持有后自动记入藏品收集册的奢侈品栏,集齐该分类全部条目可在名片菜单领 2000¢,全册集齐再领 5000¢'
    source: '据 AuctionCollection.cs:26-36,93-117'
sources:
  - source: '夜拍集装箱'
    detail: '奢侈品箱的候选货物(tier 1),三档会场都能进池;箱内货物按目标价值抽选,4300 属于中段货值,常见于中高档的奢侈品箱;拍下后箱子送到店里,开箱取出才拿到(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:37-137;AuctionNightMarketRules.cs:114-121;AuctionController.cs:1926-1975)'
related:
  - 'xiaowo_auction_century_vintage'
  - 'xiaowo_auction_amber_reserve'
  - 'xiaowo_auction_micro_engraving'
  - 'xiaowo_auction_container'
notes: '价格 4300,占 2×2 格;类型 LUXURY_ITEM,tier 1;不可堆叠、单位数量固定为 1(据 AuctionExclusiveFactory.cs:147-148);原生模板为 junk,没有饮用或展示交互(据 AuctionExclusiveSpec.cs:27)。'
---
