---
item_id: 'te_disposable_producer_label_1'
mod: 'tobacco_expansion'
usage:
  - type: 'drag-target'
    text: '把贴牌拖到自己的一包自制香烟上，消耗 1 张，公司名显示为「帕斯泰尔公司」；这家按标准价计价，加成为 0，换了也不会比原公司多卖钱。'
    source: '据 Overlabels.cs:93-120;GameplaySettings.cs:29,31'
  - type: 'limit'
    text: '只能对自制香烟使用，目标已经贴着同等级的贴牌时不让贴；贴上后想撤掉只能点「检查贴牌」，撕下即恢复原公司与价格，贴牌不退回。'
    source: '据 Overlabels.cs:95-100,141-159;ConditionMenu.cs:51-66'
  - type: 'order'
    text: '委托机估价按贴牌底下的原公司算，一次性贴牌不参与；换成帕斯泰尔这种 0 加成的公司，只影响卖给散客的价格。'
    source: '据 ProducerLabels.cs:19-27;OrderCatalog.cs:118-135'
sources:
  - source: '辰子香烟商店'
    detail: '辰子每天到店时摆在柜台的贴牌，数量为 5 张加外环区声望每 20 点 1 张，上限 15 张；等级按 roll 分档，1 级占 55%。(据 Visitors.cs:477-479;OuterTobaccoReputation.cs:38;Overlabels.cs:38-57;GameplaySettings.cs:33)'
    probability: '55%'
related:
  - 'te_disposable_producer_label_2'
  - 'te_disposable_producer_label_3'
  - 'te_disposable_producer_label_4'
  - 'te_producer_stamp_1'
  - 'te_producer_stamp_machine'
  - 'te_cigarette_regular'
notes: '价格 10，占 2×1 格；换上帕斯泰尔只改显示的公司名，价格加成 0%，被识破固定扣 10 点外环区声望。(据 Overlabels.cs:65;GameplaySettings.cs:29,37)'
---
