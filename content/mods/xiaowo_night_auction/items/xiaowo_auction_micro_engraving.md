---
item_id: 'xiaowo_auction_micro_engraving'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍藏品经纪:本件带 LUXURY_ITEM,收购 id 清单里也有它,6000 的货值配上 0/3/6/10% 的关系加成;价格不高,适合当奢侈品委托的填充件'
    source: '据 AuctionMerchants.cs:127-138,167-183,196-205;AuctionMerchantRules.cs:31-51'
  - type: 'order'
    text: '接奢侈品采购委托时一件算 1 件进度;第 3、6、9…周出现的「指定 1 件一级物品」单会在奢侈类 12 件一级货里随机点名,本件被点到时只需卖 1 件给藏品经纪即可结算(返点上限 2500)'
    source: '据 AuctionCommissions.cs:34-40;AuctionOrderRules.cs:34-40,52-60'
  - type: 'limit'
    text: '是藏品不是酒:标签里只有 LUXURY_ITEM,没有 ALCOHOL 也没有 WINE_CONTAINER_TAG,双击不会饮用;本 mod 带酒标签的只有琥珀珍藏啤酒与封存世纪陈酿'
    source: '据 AuctionExclusiveCatalog.cs:202-205,248-262;AuctionNewItems.cs:22'
  - type: 'story'
    text: '持有即记入藏品收集册的奢侈品栏;该栏 17 件,集齐领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,83-117'
sources:
  - source: '夜拍集装箱'
    detail: '奢侈品箱的候选货物(tier 1),三档会场都进池;6000 在新手场(阈值 1000/6000)落在抽货权重 5 的档,中级场与高级场则都是权重 20 的中段价位(据 AuctionCatalog.cs:240-280,300-311;AuctionLootRules.cs:13-26,37-137)'
related:
  - 'xiaowo_auction_colony_painting'
  - 'xiaowo_auction_pocket_watch'
  - 'xiaowo_auction_gilt_music_box'
  - 'xiaowo_auction_orbital_watch'
  - 'xiaowo_auction_container'
notes: '价格 6000,占 2×2 格;类型 LUXURY_ITEM,tier 1,原生模板 junk;不可堆叠、单位数量为 1(据 AuctionExclusiveCatalog.cs:204;AuctionExclusiveSpec.cs:21-27;AuctionExclusiveFactory.cs:147-148);当赠礼送出按 6000 计入奢侈累计额,过 3000 的熟客线(+3%),离 10000 的合作伙伴档还差 4000。'
---
