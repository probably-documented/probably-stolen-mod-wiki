---
item_id: 'te_disposable_producer_label_3'
mod: 'tobacco_expansion'
usage:
  - type: 'drag-target'
    text: '拖到自制香烟上消耗 1 张，公司显示为「开普勒」，售价加成 40%；这条加价盖掉原公司的加减价，两家的数值不会叠在一起。'
    source: '据 Overlabels.cs:102-120;GameplaySettings.cs:29'
  - type: 'limit'
    text: '贴上之后再点「检查贴牌」会把贴牌连同 40% 的加价一起撕掉，公司回到原来那家，贴牌不退回。'
    source: '据 Overlabels.cs:141-159;ConditionMenu.cs:59-64'
  - type: 'use'
    text: '核对标签的顾客是固定的一半：每位顾客到店时分到「查」或「不查」，被查到就扣 10 点外环区声望；同一包烟只能骗一次。'
    source: '据 Overlabels.cs:161-180,194-200;GameplaySettings.cs:35,37'
sources:
  - source: '辰子香烟商店'
    detail: '辰子的每日贴牌库存，数量为 5 加外环区声望每 20 点 1 张，封顶 15 张；本档要 roll 出 85 到 96，占 12%。(据 Visitors.cs:477-479;OuterTobaccoReputation.cs:38;Overlabels.cs:46-52;GameplaySettings.cs:33)'
    probability: '12%'
related:
  - 'te_disposable_producer_label_1'
  - 'te_disposable_producer_label_2'
  - 'te_disposable_producer_label_4'
  - 'te_producer_stamp_3'
  - 'te_producer_stamp_machine'
  - 'te_cigarette_osmanthus'
notes: '价格 60，占 2×1 格；加价 40%，是四档贴牌里第二贵的一档。(据 GameplaySettings.cs:29,31;Overlabels.cs:65)'
---
