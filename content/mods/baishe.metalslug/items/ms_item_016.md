---
item_id: 'ms_item_016'
mod: 'baishe.metalslug'
usage:
  - type: 'sell'
    text: '只能按原版普通客人的口味出手: 本 mod 的日用品收货单写的是 HOUSEHOLD_GOOD(马可, 上班族俘虏, 阿马迪斯防化士兵), 臭鞋挂的是 HOUSEHOLD, 对不上, 小队来客不会为它开价'
    source: '据 MsTradePolicy.cs:7-43,101-122;MsItemCatalog.cs:25'
  - type: 'sell'
    text: '火星人(射线枪)挂 ALL_TYPE, 什么都收, 开场白自己写了出价不高; 他要黑市声望 20 以上才会进池, 属于稀有来客'
    source: '据 MsTradePolicy.cs:134-144;MsVisitPolicy.cs:25-35'
  - type: 'limit'
    text: '摆进展示柜不导向任何 mod 来客: 展示柜导向表里没有 HOUSEHOLD 这一类, 只有 HOUSEHOLD_GOOD 才对应日用品买家'
    source: '据 MsVisits.cs:649-682'
sources:
  - source: '原版日用品掉落表'
    detail: '以 0.8 权重登记进 householdTable, 从住户容器与拾荒里开出, 是这批里最便宜的日用品之一 (据 MsSupply.cs:50-70,165-183,194-209)'
related:
  - 'ms_item_012'
  - 'ms_item_018'
  - 'ms_striped_underwear'
  - 'ms_briefcase'
notes: '价格 15, 占 2×2; 只带 HOUSEHOLD 与 MS 类型, 不带 LUXURY_ITEM, 进不了奢侈品陈列 (据 MsItemCatalog.cs:25)。'
---
