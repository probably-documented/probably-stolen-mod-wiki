---
item_id: 'be_cat_yoyou_satchel'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '当容器用: 模板是原版挎包, 内格 8×8, 出门时装随身物件'
    source: '据 RemainingItems.cs:61,185-213'
  - type: 'sell'
    text: '基础价 1107, 比装它的容器盲盒(1000)还贵一点; 摆上柜台就按这个价起卖'
    source: '据 RemainingItems.cs:61,152'
  - type: 'limit'
    text: '没有配方也不上货架: 唯一来源是容器盲盒, 七件里占 5% 权重, 每盒只出一件'
    source: '据 RemainingConsumables.cs:175;Localization/zh.csv:353'
sources:
  - source: '容器盲盒'
    detail: '双击容器盲盒按权重抽一件: 牢力士 25%、电子幽灵 15%、樱雪囊 5%、猫又又 5%、暖心杯 30%、甜心杯 15%、爱心杯 5%（据 RemainingConsumables.cs:175;Localization/zh.csv:353）'
    probability: '5%'
related:
  - 'be_container_blindbox'
  - 'be_sakura_bag'
  - 'be_cyber_bag'
  - 'be_47_love_cup'
  - 'be_cat_yoyou_wine'
notes: '价格 1107, 占 3×3 格, 内格 8×8; 同盒的樱雪囊、电子幽灵也是背包类。(据 RemainingItems.cs:58-61,199)'
---
