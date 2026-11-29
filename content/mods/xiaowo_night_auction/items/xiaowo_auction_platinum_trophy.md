---
item_id: 'xiaowo_auction_platinum_trophy'
mod: 'xiaowo_night_auction'
usage:
  - type: 'showcase'
    text: '放进店铺橱窗额外加 8 点吸引力,取出即失效;同款不叠加,和殖民时代风景画(3)、鎏金机械音乐盒(5)合计封顶 15 点(3+5+8=16 被压到 15),这 8 点加在特性倍率算完之后'
    source: '据 AuctionItemLinkRules.cs:74-97,120-125;AuctionItemLinks.cs:346-370;AuctionShowcaseAttractionPatch.cs:5-15'
  - type: 'sell'
    text: '卖给夜拍藏品经纪:24000 的货值在中高档箱里能做主力,核心伙伴 +10% 时单件约 26400;未建立合作时 100000 预算一次也只吃得下四件左右'
    source: '据 AuctionMerchants.cs:132-138,196-205;AuctionMerchantRules.cs:7-51;AuctionMerchantRelations.cs:109-138'
  - type: 'trade'
    text: '当赠礼送出按 24000 计入奢侈品累计额,离 25000 的核心伙伴线只差 1000,单件只能停在合作伙伴(+6%);再补一件千元以上的奢侈品才满级'
    source: '据 AuctionMerchantRelations.cs:155-170,197-272;AuctionMerchantRules.cs:7-51'
  - type: 'story'
    text: '持有即记入藏品收集册的奢侈品栏,集齐该分类领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-57,93-117'
sources:
  - source: '夜拍集装箱'
    detail: '奢侈品箱的候选货物(tier 2),中级与高级场能出,新手场抽不到;24000 在新手场与中级场都落在第 5 档(权重 1),高级场第 4 档(5),整体偏稀有(据 AuctionNewItems.cs:27;AuctionCatalog.cs:262-271;AuctionLootRules.cs:13-26,44-46)'
related:
  - 'xiaowo_auction_colony_painting'
  - 'xiaowo_auction_gilt_music_box'
  - 'xiaowo_auction_imperial_diadem'
  - 'xiaowo_auction_black_diamond'
  - 'xiaowo_auction_container'
notes: '价格 24000,占 2×3 格;类型 LUXURY_ITEM,tier 2;三件固定展示加成件里加成最高的一件(8),也是唯一 2×3 的;不可堆叠、单位 1(据 AuctionNewItems.cs:27;AuctionItemLinkRules.cs:74-83;AuctionExclusiveFactory.cs:147-148)。'
---
