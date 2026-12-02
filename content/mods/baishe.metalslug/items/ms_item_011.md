---
item_id: 'ms_item_011'
mod: 'baishe.metalslug'
usage:
  - type: 'showcase'
    text: '单件 110 够不到展示柜的 145 判定线, 和情书同摆正好 190: 两件同属 LUXURY_ITEM, 奢侈品成为当天陈列里最值钱的一类时, 有 60% 概率把普通来客定向成托勒密, 拿到相框后也可能是相川留美'
    source: '据 MsVisits.cs:500-530,584-626,649-678'
  - type: 'sell'
    text: '托勒密的单子收 LUXURY_ITEM 与 ART, 预算 6000, 是能把它卖上价的人; 他不摆摊, 得先靠展示柜把奢侈品堆够再等人上门'
    source: '据 MsTradePolicy.cs:160-170'
  - type: 'limit'
    text: '不是钥匙也不是材料: 没有 ACCESS_CARD, 代码里也没有开箱或加工判定, 只能当贵重品卖掉或摆着'
    source: '据 MsItemCatalog.cs:20;MsBoxes.cs:103-124'
sources:
  - source: '相川姐妹商店货架'
    detail: '商店每天开门时从 7 件收藏品(宝箱, 两只布娃娃, 心之匙, 情书, 红玫瑰, 金币)里抽 2 件摆上柜台, 价格随姐妹状态上下浮动 15%; 第 8 天前商店不出现 (据 MsSistersShop.cs:44,97,152-160;MsSistersShopLocation.cs:57-64,136-159)'
    probability: '约 2/7'
  - source: '原版垃圾掉落表'
    detail: '以 0.8 权重登记进 junkTable, 拾荒与容器都可能开出, 材料类才 0.35 (据 MsSupply.cs:50-70,165-183,194-209)'
related:
  - 'ms_item_012'
  - 'ms_item_008'
  - 'ms_item_009'
  - 'ms_item_010'
  - 'ms_rose'
  - 'ms_gold_coin'
notes: '价格 110, 占 1×2; 只带 LUXURY_ITEM 与 MS 类型, 三色宝石之外没有开锁能力, 任何商人的出售货单上也没有它 (据 MsItemCatalog.cs:20;据 MsTradePolicy.cs:7-232)。'
---
