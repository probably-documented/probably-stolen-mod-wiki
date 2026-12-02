---
item_id: 'be_midautumn_bag'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '当背包用: 模板是原版挎包, 内格 20×15, 打开后窗口一次只铺 7 行, 往下滚看剩下的格子'
    source: '据 RemainingItems.cs:57,185-199;BackpackGrid.cs:25-30'
  - type: 'limit'
    text: '内格是 20×15 的长方形, 在同盒的挎包里最大: 牢力士 6×6、电子幽灵与猫又又 8×8、樱雪囊 12×10; 它不是暗格, 里面的东西照常参与安检'
    source: '据 RemainingItems.cs:57-61,200-212'
  - type: 'sell'
    text: '标价 0, 卖不出价; 价值全在装东西这件事上, 中秋盲盒里也只占 5%, 是全盒最稀的一件'
    source: '据 RemainingItems.cs:57,152;RemainingConsumables.cs:176'
sources:
  - source: '中秋盲盒「限定」'
    detail: '中秋盲盒七件奖品里, 玉兔怀袖只占 5% 权重, 比四件装饰(各 10%)、月华桂(25%)与月团礼盒(30%)都难出; 开出来占 3×3 格, 内格 20×15（据 RemainingConsumables.cs:176;RemainingItems.cs:57）'
    probability: '5%'
related:
  - 'be_midautumn_blindbox'
  - 'be_cat_yoyou_satchel'
  - 'be_sakura_bag'
  - 'be_laolishi_bag'
  - 'be_compact_smuggler_bay'
notes: '价格 0, 外占 3×3 格, 内格 20×15; 模板是原版挎包, 另套了一层可滚动的背包窗口(默认露出 7 行)。(据 RemainingItems.cs:57,187-196)'
---
