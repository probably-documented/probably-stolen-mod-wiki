---
item_id: 'be_laolishi_bag'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '拖进角色的背包栏装备, 打开后内部是 6×6 共 36 格; 与原生手提包同一模板, 打开方式也和它一致'
    source: '据 RemainingItems.cs:60,186-199'
  - type: 'limit'
    text: '它只是背包, 不是暗格: 没有隐藏标记, 也不改容器标识, 摆在店里时里面的东西照常参与安检; 要藏违禁品得用四十七暗格'
    source: '据 RemainingItems.cs:200-212'
  - type: 'sell'
    text: '基础价 500, 在容器盲盒七件里属中低档: 比电子幽灵(800)、猫又又小挎包(1107)、四十七爱心杯(1400)、樱雪囊(2525)便宜, 比两只 xuxu 杯(200 与 400)贵'
    source: '据 RemainingItems.cs:51-61'
sources:
  - source: '容器盲盒'
    detail: '双击容器盲盒(基础价 1000)随机给一件容器: 牢力士 25%、电子幽灵 15%、樱雪囊 5%、猫又又小挎包 5%、xuxu暖心杯 30%、xuxu甜心杯 15%、四十七爱心杯 5%（据 RemainingConsumables.cs:175;Localization/zh.csv:353）'
    probability: '25%'
related:
  - 'be_container_blindbox'
  - 'be_cyber_bag'
  - 'be_sakura_bag'
  - 'be_cat_yoyou_satchel'
  - 'be_compact_smuggler_bay'
notes: '价格 500, 外占 3×2 格; 内部 6×6, 模板是原版手提包。(据 RemainingItems.cs:60,186-199)'
---
