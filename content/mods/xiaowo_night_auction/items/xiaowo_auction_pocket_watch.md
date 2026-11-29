---
item_id: 'xiaowo_auction_pocket_watch'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍藏品经纪:靠 LUXURY_ITEM 进收购清单,1500 的货值偏低,收购加成还是按赠礼档 0/3/6/10%;它更适合当常备货源而不是一次吃预算的大件'
    source: '据 AuctionMerchants.cs:132-138,196-205;AuctionMerchantRules.cs:7-51;AuctionMerchantRelations.cs:109-138'
  - type: 'trade'
    text: '当赠礼送出按 1500 计入奢侈品累计额:两件正好 3000 踩到熟客线(+3%),要七件(10500)才进合作伙伴档'
    source: '据 AuctionMerchantRelations.cs:155-170,197-272;AuctionMerchantRules.cs:7-30'
  - type: 'showcase'
    text: '放进橱窗不增加店铺吸引力:带固定展示加成的只有殖民时代风景画(3)、鎏金机械音乐盒(5)、星际赛事白金奖杯(8)三件,其余奢侈品只算陈列'
    source: '据 AuctionItemLinkRules.cs:74-97;AuctionItemLinks.cs:346-370'
  - type: 'story'
    text: '持有即记入藏品收集册的奢侈品栏;该栏 17 件集齐领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-57,93-117'
sources:
  - source: '夜拍集装箱'
    detail: '奢侈品箱的候选货物(tier 1),三档会场都能出;1500 在新手场是第 4 档(权重 5),中级场第 3 档(20),高级场掉到第 2 档(60),所以高级场最常见(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:13-26,37-115)'
related:
  - 'xiaowo_auction_pearl_necklace'
  - 'xiaowo_auction_gilt_music_box'
  - 'xiaowo_auction_orbital_watch'
  - 'xiaowo_auction_century_vintage'
  - 'xiaowo_auction_container'
notes: '价格 1500,占 2×2 格;类型 LUXURY_ITEM,tier 1;原生模板 junk,双击不会走时或装备;不可堆叠、单位 1(据 AuctionExclusiveCatalog.cs:201;AuctionExclusiveFactory.cs:108-123,147-148)。'
---
