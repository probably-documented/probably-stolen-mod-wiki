---
item_id: 'be_low_blindbox'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '双击打开, 得到两颗凡间种子: 9 种凡间种子等概率, 两次独立抽取, 可能两颗同种'
    source: '据 RemainingConsumables.cs:169,181-185;BrewingSeeds.cs:30-38'
  - type: 'limit'
    text: '盒子要放在自己的容器里才能开; 开出时若没有能放下的空位, 本次不生效, 盒子也不会被消耗'
    source: '据 RemainingConsumables.cs:202-207,226-285'
  - type: 'sell'
    text: '基础价 70, 不开盒也能当奢侈品直接卖掉'
    source: '据 RemainingItems.cs:85,152,261-263'
sources:
  - source: '四十七的酿酒商店'
    detail: '夜晚去酿酒商店, 货架上就有一件(坐标 0,11), 基础价 70; 每次进店补一次货（据 FormalShopLayout.cs:62;FormalShop.cs:283-320）'
related:
  - 'be_lemon_seed'
  - 'be_chili_seed'
  - 'be_mid_blindbox'
  - 'be_premium_blindbox'
  - 'be_afterglow_blindbox'
notes: '价格 70, 占 2×2 格; 只出凡间档的 9 种种子, 比 150 的中级盲盒低一档。(据 RemainingItems.cs:85-86;RemainingConsumables.cs:169)'
---
