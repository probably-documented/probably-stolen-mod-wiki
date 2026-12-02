---
item_id: 'te_disposable_producer_label_4'
mod: 'tobacco_expansion'
usage:
  - type: 'drag-target'
    text: '拖到自制香烟上消耗 1 张，公司名变成「xuxu外环公司」，售价加成 80%，是四档里最高的一档；替换原公司的加减价，不叠加。'
    source: '据 Overlabels.cs:102-120;GameplaySettings.cs:29'
  - type: 'limit'
    text: '同一包烟上已有 4 级贴牌时无法再贴；撕牌只能走「检查贴牌」，公司恢复原样且贴牌不返还。'
    source: '据 Overlabels.cs:97,141-159;ConditionMenu.cs:59-64'
  - type: 'sell'
    text: '120 的贴牌把加价顶到 80%，适合贴在高价果味烟或雪茄上；委托仍按原公司估值，抬高不了委托价。'
    source: '据 Overlabels.cs:194-200;ProducerLabels.cs:19-27;OrderCatalog.cs:118-135'
sources:
  - source: '辰子香烟商店'
    detail: '辰子柜台每日贴牌之一，总量随外环区声望增加；本档要 roll 出 97 以上，只占 3%，普通香烟上也可能已经贴着它出厂。(据 Visitors.cs:477-479,496-499;OuterTobaccoReputation.cs:38;Overlabels.cs:48-51;GameplaySettings.cs:33)'
    probability: '3%'
related:
  - 'te_disposable_producer_label_1'
  - 'te_disposable_producer_label_2'
  - 'te_disposable_producer_label_3'
  - 'te_producer_stamp_4'
  - 'te_producer_stamp_machine'
  - 'te_cigar'
notes: '价格 120，占 2×1 格；加价 80%，与 xuxu外环公司印章对应，但贴牌用完即弃。(据 GameplaySettings.cs:29,31;Overlabels.cs:65)'
---
