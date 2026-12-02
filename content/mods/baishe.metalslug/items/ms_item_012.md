---
item_id: 'ms_item_012'
mod: 'baishe.metalslug'
usage:
  - type: 'showcase'
    text: '80 的单价单摆到不了 145, 得和另一件奢侈品一起算: 加上心之匙正好 190, 奢侈品成为陈列里最值钱的一类后, 60% 概率把普通来客定向成托勒密或(有相框时)相川留美'
    source: '据 MsVisits.cs:500-530,584-626,649-678'
  - type: 'sell'
    text: '托勒密收 LUXURY_ITEM 与 ART, 预算 6000; 想按奢侈品脱手就等他上门, 别指望商人货架, 情书不在任何出售货单里'
    source: '据 MsTradePolicy.cs:160-170,7-232'
  - type: 'limit'
    text: '挂的是 HOUSEHOLD, 而本 mod 的日用品收货口径是 HOUSEHOLD_GOOD(马可, 上班族俘虏, 阿马迪斯防化士兵), 日用品那条线不认它, 只能走奢侈品'
    source: '据 MsItemCatalog.cs:21;MsTradePolicy.cs:16,108,119'
sources:
  - source: '相川姐妹商店货架'
    detail: '和心之匙同属那 7 件收藏品, 每天抽 2 件上架, 价格随姐妹状态上下浮动 15%; 第 8 天前商店不出现 (据 MsSistersShop.cs:44,97,152-160;MsSistersShopLocation.cs:57-64,136-159)'
    probability: '约 2/7'
  - source: '原版日用品掉落表'
    detail: '以 0.8 权重登记进 householdTable, 从住户容器与拾荒里开出 (据 MsSupply.cs:50-70,165-183,194-209)'
related:
  - 'ms_item_011'
  - 'ms_item_016'
  - 'ms_item_009'
  - 'ms_gold_coin'
notes: '价格 80, 占 2×1; 类型 LUXURY_ITEM|HOUSEHOLD|MS; HOUSEHOLD 与 HOUSEHOLD_GOOD 是两种类型, 后者才进日用品收货单 (据 MsItemCatalog.cs:21;据 MsTradePolicy.cs:16,108,119)。'
---
