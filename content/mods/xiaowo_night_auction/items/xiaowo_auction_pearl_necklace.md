---
item_id: 'xiaowo_auction_pearl_necklace'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍藏品经纪:1900 的奢侈品按 LUXURY_ITEM 进收购清单,成交价随赠礼累计额上浮 0/3/6/10%;占格窄、单价低,适合一次摆几件一起出'
    source: '据 AuctionMerchants.cs:132-138,196-205;AuctionMerchantRules.cs:7-51;AuctionMerchantRelations.cs:109-138'
  - type: 'trade'
    text: '当赠礼送出按 1900 计入奢侈品累计额:两件 3800 刚过 3000 熟客线,要六件(11400)才到 10000 的合作伙伴档'
    source: '据 AuctionMerchantRelations.cs:155-170,197-272;AuctionMerchantRules.cs:7-30'
  - type: 'limit'
    text: '不能佩戴:没有装备槽回调,也不加魅力或谈判,双击不会出现试戴或鉴定;它只是首饰外观的货物'
    source: '据 AuctionExclusiveSpec.cs:27;AuctionExclusiveFactory.cs:108-123,138-222'
  - type: 'story'
    text: '持有即记入藏品收集册的奢侈品栏,集齐该分类领 2000¢,全册再领 5000¢'
    source: '据 AuctionCollection.cs:26-57,93-117'
sources:
  - source: '夜拍集装箱'
    detail: '奢侈品箱的候选货物(tier 1),三档会场都能出;1900 在新手场是第 4 档(权重 5),中级场第 3 档(20),高级场第 2 档(60);占 1×2,是奢侈品里最窄的一档(据 AuctionNewItems.cs:23;AuctionLootRules.cs:13-26,37-115)'
related:
  - 'xiaowo_auction_pocket_watch'
  - 'xiaowo_auction_enamel_brooch'
  - 'xiaowo_auction_silk_scarf'
  - 'xiaowo_auction_zero_g_perfume'
  - 'xiaowo_auction_container'
notes: '价格 1900,占 1×2 格(竖放);类型 LUXURY_ITEM,tier 1;原生模板 junk,不可堆叠、单位 1(据 AuctionNewItems.cs:23;AuctionExclusiveFactory.cs:147-148)。'
---
