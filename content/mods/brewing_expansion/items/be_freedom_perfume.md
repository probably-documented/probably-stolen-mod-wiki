---
item_id: 'be_freedom_perfume'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '在店里点一次喷一下, 从罪证里抹掉 2000 点; 一件 5 次, 全部喷完正好消 10000 点'
    source: '据 RemainingConsumables.cs:97-121,134-163;RemainingItems.cs:254'
  - type: 'limit'
    text: '每喷一次瓶子掉 600 的价值(3000 按 5 次摊), 剩几次就值几次的钱, 喷完即消失'
    source: '据 RemainingItems.cs:254,318-326'
  - type: 'limit'
    text: '瓶子自带 4 级违禁标记, 带在身上算违禁品; 用它消罪证不妨碍它自己被查'
    source: '据 RemainingItems.cs:251-258;RemainingConsumables.cs:103-115'
  - type: 'sell'
    text: '没用过时按基础价 3000 卖给顾客, 已经喷过几次就按剩余次数折价'
    source: '据 RemainingItems.cs:98,152,318-326'
sources:
  - source: '四十七的酿酒商店'
    detail: '夜晚去酿酒商店, 货架上一件(坐标 10,13), 基础价 3000; 每次进店补一次货, 买走后要等下一趟（据 FormalShopLayout.cs:72;FormalShop.cs:170-189;RemainingItems.cs:98）'
related:
  - 'be_contraband_perfume'
  - 'be_trade_perfume'
  - 'be_figurine_blindbox'
  - 'be_container_blindbox'
notes: '价格 3000, 占 2×2 格; 5 次各 2000 点罪证, 每次消耗后价值减 600。(据 RemainingItems.cs:98,254;RemainingConsumables.cs:114)'
---
