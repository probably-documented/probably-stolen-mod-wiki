---
item_id: 'be_sakura_bag'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '拖进角色的背包栏装备, 打开后内格 12×10 共 120 格, 装得下出门要带的全部随身物件; 模板是原版挎包, 摆出来外占 3×3'
    source: '据 RemainingItems.cs:58,185-199'
  - type: 'limit'
    text: '它只是背包, 不是暗格: 没有隐藏标记, 也不改容器的 smuggler_bay 标识, 摆店里时里面的东西照常参与安检; 要藏东西得另配四十七暗格'
    source: '据 RemainingItems.cs:198-212'
  - type: 'sell'
    text: '基础价 2525, 是容器盲盒七件里最贵的一件: 第二的四十七爱心杯 1400, 猫又又小挎包 1107、电子幽灵与牢力士更低'
    source: '据 RemainingItems.cs:54-61;RemainingConsumables.cs:175'
sources:
  - source: '容器盲盒'
    detail: '双击容器盲盒(基础价 1000)随机给一件容器: 牢力士 25%、电子幽灵 15%、樱雪囊 5%、猫又又小挎包 5%、xuxu 暖心杯 30%、xuxu 甜心杯 15%、四十七爱心杯 5%（据 RemainingConsumables.cs:175;RemainingItems.cs:90）'
    probability: '5%'
related:
  - 'be_container_blindbox'
  - 'be_midautumn_bag'
  - 'be_cat_yoyou_satchel'
  - 'be_cyber_bag'
  - 'be_laolishi_bag'
  - 'be_compact_smuggler_bay'
notes: '价格 2525, 外占 3×3 格, 内格 12×10; 同盒的其它背包内格分别是 6×6、8×8、8×8, 樱雪囊最大。(据 RemainingItems.cs:57-61,185-199)'
---
