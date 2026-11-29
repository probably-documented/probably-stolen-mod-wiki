---
item_id: 'xiaowo_auction_amber_reserve'
mod: 'xiaowo_night_auction'
usage:
  - type: 'eat'
    text: '双击饮用,沿用原版红啤酒的效果与使用条件,饮用后消耗;本件以红啤酒为原生模板,效果列表、可用场合和是否能在店外使用都直接复制自原版条目'
    source: '据 AuctionNewItems.cs:22;AuctionItemLinks.cs:79-123'
  - type: 'sell'
    text: '卖给夜拍藏品经纪:本件是奢侈品兼酒类,商人的收购清单里直接列了它,收购价再按与该商人的赠礼累计额上浮,0/3/6/10% 分别对应累计 0/3000/10000/25000¢'
    source: '据 AuctionMerchants.cs:132-138,196-205;AuctionMerchantRules.cs:7-40;AuctionMerchantRelations.cs:109-138'
  - type: 'story'
    text: '持有后自动记入藏品收集册的奢侈品栏,集齐该分类全部条目可在名片菜单领 2000¢,全册集齐再领 5000¢;只记录所有者,卖出或赠出后已记录的条目不会消失'
    source: '据 AuctionCollection.cs:26-36,38-57,93-117'
sources:
  - source: '夜拍集装箱'
    detail: '夜拍给每个箱子生成货物时,本件作为奢侈品箱的候选货物加入(tier 1),再按箱子的目标价值与主类别比例抽选;三档会场都能出现,拍下后箱子送到店里,开箱把货物摆进取出窗口才能拿到(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:37-137;AuctionNightMarketRules.cs:114-121;AuctionController.cs:1926-1975);货物按价值抽选,没有固定掉落率'
related:
  - 'xiaowo_auction_century_vintage'
  - 'xiaowo_auction_crystal_wine_set'
  - 'xiaowo_auction_container'
  - 'xiaowo_auction_phone_card'
notes: '价格 980,占 1×2 格;类型为 LUXURY_ITEM 与 ALCOHOL,单位数量固定为 1 且不可堆叠(据 AuctionExclusiveFactory.cs:147-148);原生模板是红啤酒(据 AuctionNewItems.cs:22);风味文案与其它专属货物相同。'
---
