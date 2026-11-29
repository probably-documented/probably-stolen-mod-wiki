---
item_id: 'gw_fire_control_core'
mod: 'deep_space_armory'
usage:
  - type: 'learn'
    text: '第二章研发单「火控核心研发」完成后，火控核心登记进铁血工造前哨站的常售清单，可以花 900 买下；研发单要交 2 个电子元件、4 个高精组件，还得有一件带自学习算法效果的模组。'
    source: '据 JobBoard.cs:541-558、OutpostUnlocks.cs:56-72、IronbloodOutpostLocation.cs:63-100'
  - type: 'story'
    text: '研发单解锁之后，正确抓捕改造体客户会额外掉一个火控核心到柜台，同时铁血声望 +5；抓错人只扣声望。'
    source: '据 IronbloodArrestButton.cs:425-437'
  - type: 'limit'
    text: '价格 900、占 4×4，类型是 LUXURY_ITEM，带 FIRE_CONTROL_CORE_TAG；它不是消耗品，也没有任何制造或加工配方，拿到手只能持有、当奢侈品计价或转手。'
    source: '据 FireControlCore.cs:12-30'
sources:
  - source: '铁血工造前哨站'
    detail: '研发单交付后解锁货架位，前哨站按物品自身价值 900 出售；同一张清单上还有四色芯片、三台机器与三色零件（据 IronbloodOutpostLocation.cs:15、IronbloodOutpostLocation.cs:63-100、OutpostUnlocks.cs:92-103）。'
  - source: '逮捕改造体'
    detail: '在店里抓走改造体客户时，若「火控核心研发」已经做完，柜台直接放一个火控核心（据 IronbloodArrestButton.cs:410-439）。'
related:
  - 'gw_part_precision'
  - 'gw_part_ic'
  - 'gw_chip_ironblood_2'
  - 'gw_terminal'
notes: '价格 900、占 4×4；描述里的用途是改造人形火控系统，游戏内只作为奢侈品与研发解锁物存在，没有额外的数值效果（据 FireControlCore.cs:22-30、Localization/zh.csv:706-708）。'
---
