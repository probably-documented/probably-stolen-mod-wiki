---
item_id: 'te_producer_stamp_1'
mod: 'tobacco_expansion'
usage:
  - type: 'drag-target'
    text: '把印章拖进制烟印章机的任一槽位，在右侧下拉菜单选「激活」，再把印章机拖到自己的一包自制香烟上，公司名就换成「帕斯泰尔公司」。'
    source: '据 StampMachine.cs:60-83,150-178,235-274'
  - type: 'sell'
    text: '这家的价格修正是 0%，是四枚里唯一的「标准价」：基础烟底价 100，出厂「手工自制」卖 80，盖上这枚后按 100 计价，不多也不少。'
    source: '据 GameplaySettings.cs:29;ProducerLabels.cs:65;zh.csv te_manual_5_0'
  - type: 'limit'
    text: '盖的时候连同一次性贴牌一起清掉，只留这一家的加减价；对成品烟包或别人的货物拖上去没反应，只认自己库存里的自制香烟。'
    source: '据 StampMachine.cs:180-204;ProducerLabels.cs:68-83;Rules.cs:297-306'
  - type: 'order'
    text: '第一枚印章来自 xuxu 的特殊委托：一周内交满 7 个普通委托后才出现，要 5 支凡间档香烟，接单后 3 天内交货，只给印章、4 颗种子和 5 点外环区声望。'
    source: '据 SpecialCommissions.cs:39-93;GameplaySettings.cs:65,41;OrderRewards.cs:92,106-111'
sources:
  - source: 'xuxu 的特殊委托'
    detail: '一周（第 1 天起每 7 天一段）内交满 7 个不同委托后，委托机放出这枚印章的单；没接下的单子在下一周刷新时消失，接单后 3 天到期，交货时印章从后仓发放。(据 SpecialCommissions.cs:9-18,39-93;GameplaySettings.cs:65;Orders.cs:76-93;OrderRewards.cs:116-131)'
related:
  - 'te_producer_stamp_2'
  - 'te_producer_stamp_3'
  - 'te_producer_stamp_4'
  - 'te_producer_stamp_machine'
  - 'te_disposable_producer_label_1'
  - 'te_cigarette_regular'
notes: '价格 0，占 2×2 格；印章和印章机都不消耗，同一存档每枚只发一次，四枚收齐后特殊委托改为第五单「多年生试验」。(据 StampMachine.cs:44-59,189-204;OrderRewards.cs:128-129;SpecialCommissions.cs:43-73)'
---
