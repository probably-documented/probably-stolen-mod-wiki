---
item_id: 'disasterday_lh_water_ration'
mod: 'disaster_day'
usage:
  - type: 'drag-target'
    text: '拖到液体容器上倒出来：目标不能带酒容器标签，且容器剩余容量装得下 750 毫升时，往容器里加 750000 的纯水、播一声倒水音效，这张配给券随之销毁；装不下的容器不接，券也不会少'
    source: '据 DisasterDayItems.cs:153, :286-302'
  - type: 'sell'
    text: '标价 100，登记水配给、奢侈品与自定义品类「管制品」，带灯塔生物研究中心的厂商标记'
    source: '据 DisasterDayItems.cs:153, :276-282, DisasterDay_TypeName_Patch.cs:9-12, zh.csv:229'
  - type: 'limit'
    text: '跟其他管制品一样只能从卖家手里碰运气：灯塔声望 ≥100 时那次来访掷 50%，四件里随机一件，抽到纯水配给也是四分之一'
    source: '据 DisasterDayItems.cs:90, DisasterDayLighthouseVisitors.cs:135-139'
sources:
  - source: '灯塔卖家的管制品'
    detail: '灯塔声望 ≥60 后卖家每 7 天最多来一次；声望 ≥100 时该次来访另掷 50%，从不知名的血液、强效药、水母皮、纯水配给里抽一件追加（据 DisasterDayLighthouseVisitors.cs:10, :45-49, :116-145）'
    probability: '来访时 50%，再过四选一'
related:
  - 'disasterday_lh_bandage'
  - 'disasterday_lh_antibiotic'
  - 'disasterday_unknown_blood'
  - 'disasterday_rage_guide'
notes: '价格 100，占 2×2 格；描述写 750 毫升，源码实际加进容器的是 750000，两者是同一件事的两种写法。带酒的容器接不了这张券，空瓶和普通水容器可以（据 DisasterDayItems.cs:86-88, :286-302）。'
---
