---
item_id: 'be_cyber_bag'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '拖进角色的背包栏装备, 打开后内部是 8×8 共 64 格, 比原版手提包(6×3)大得多; 与原生手提包同一模板, 战斗中也能打开'
    source: '据 RemainingItems.cs:59,186-199'
  - type: 'limit'
    text: '它只是背包, 不是暗格: 没有隐藏标记, 也不改容器标识, 摆在店里时里面的东西照常参与安检; 要藏违禁品得用四十七暗格'
    source: '据 RemainingItems.cs:200-212'
  - type: 'sell'
    text: '基础价 800, 是容器盲盒七件容器里第二便宜的, 只比牢力士(500)贵'
    source: '据 RemainingItems.cs:58-61'
sources:
  - source: '容器盲盒'
    detail: '双击容器盲盒(基础价 1000)随机给一件容器: 牢力士 25%、电子幽灵 15%、樱雪囊 5%、猫又又小挎包 5%、xuxu暖心杯 30%、xuxu甜心杯 15%、四十七爱心杯 5%（据 RemainingConsumables.cs:175;Localization/zh.csv:353）'
    probability: '15%'
related:
  - 'be_laolishi_bag'
  - 'be_sakura_bag'
  - 'be_cat_yoyou_satchel'
  - 'be_container_blindbox'
  - 'be_compact_smuggler_bay'
notes: '价格 800, 占地 3×2 格; 模板是原版手提包, 内部格子被改成 8×8。(据 RemainingItems.cs:59,186-199)'
---
