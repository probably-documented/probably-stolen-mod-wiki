---
item_id: 'ms_item_018'
mod: 'baishe.metalslug'
usage:
  - type: 'sell'
    text: '雪人的货架上有骨头, 肉和鱼(他卖给你), 但他只收 FOOD 与 ANIMAL, 不收 JUNK; 从他那儿买来的骨头塞不回去'
    source: '据 MsTradePolicy.cs:66-78;MsItemCatalog.cs:27'
  - type: 'sell'
    text: '剩下的去处是普通客人和火星人(射线枪)的 ALL_TYPE 单, 单价 25 只够垫零头, 稀有来客还要黑市声望 20 以上'
    source: '据 MsTradePolicy.cs:134-144;MsVisitPolicy.cs:25-35'
  - type: 'limit'
    text: 'JUNK 类不在展示柜导向表里, 摆出来不会定向任何 mod 来客'
    source: '据 MsVisits.cs:649-682'
sources:
  - source: '原版垃圾掉落表'
    detail: '以 0.8 权重登记进 junkTable, 拾荒与容器都可能开出 (据 MsSupply.cs:50-70,165-183,194-209)'
  - source: '雪人货架'
    detail: '雪人只在来店时按货单卖骨头, 肉和鱼三样, 预算 1200; 他的货单不是每天的固定阵容, 属于普通来客轮换 (据 MsTradePolicy.cs:66-78)'
related:
  - 'ms_item_016'
  - 'ms_item_071'
  - 'ms_item_080'
  - 'ms_item_070'
notes: '价格 25, 占 2×1; 只带 JUNK 与 MS 类型; 全代码只有交易策略提到它, 没有加工或喂养配方 (据 MsTradePolicy.cs:74)。'
---
