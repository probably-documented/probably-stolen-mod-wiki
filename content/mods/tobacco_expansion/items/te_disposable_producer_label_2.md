---
item_id: 'te_disposable_producer_label_2'
mod: 'tobacco_expansion'
usage:
  - type: 'drag-target'
    text: '拖到自己的一包自制香烟上消耗 1 张，公司改成「远日点星际」，这一档的售价加成是 20%；原来那家公司的加减价被整体替换，不叠加。'
    source: '据 Overlabels.cs:102-120;GameplaySettings.cs:29'
  - type: 'limit'
    text: '目标已经贴着 2 级贴牌时贴不上去；点「检查贴牌」撕掉后公司恢复原样，贴牌本身不返还，等于把这 25 花的钱直接烧掉。'
    source: '据 Overlabels.cs:97,141-159;ConditionMenu.cs:59-64'
  - type: 'sell'
    text: '25 的进价换一包烟 20% 的加价：卖得越贵赚得越多，但被核对标签的顾客识破时固定扣 10 点外环区声望，赔的声望不随售价变化。'
    source: '据 Overlabels.cs:194-200;GameplaySettings.cs:31,37'
sources:
  - source: '辰子香烟商店'
    detail: '辰子每天带到柜台的贴牌，数量随外环区声望上涨（基础 5 张，每 20 点加 1 张）；本档按 roll 落在 55 到 84 之间抽出，占三成。(据 Visitors.cs:477-479;OuterTobaccoReputation.cs:38;Overlabels.cs:44-56;GameplaySettings.cs:33)'
    probability: '30%'
related:
  - 'te_disposable_producer_label_1'
  - 'te_disposable_producer_label_3'
  - 'te_disposable_producer_label_4'
  - 'te_producer_stamp_2'
  - 'te_producer_stamp_machine'
  - 'te_cigarette_jasmine'
notes: '价格 25，占 2×1 格；加价 20%，与远日点星际印章同一家公司，贴牌是一次性的、印章可永久复用。(据 GameplaySettings.cs:29,31;Overlabels.cs:65)'
---
