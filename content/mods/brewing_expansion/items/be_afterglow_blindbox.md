---
item_id: 'be_afterglow_blindbox'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '双击打开, 得到两颗遗光种子: 每一颗都在虚空李种子与星尘莓种子之间等概率, 所以可能两颗同种'
    source: '据 RemainingConsumables.cs:172,181-185;BrewingSeeds.cs:44-45'
  - type: 'limit'
    text: '盒子得放在自己的容器里才能开; 开出时若没有能放下的空位, 本次不生效, 盒子也不会被消耗'
    source: '据 RemainingConsumables.cs:202-207,226-285'
  - type: 'sell'
    text: '基础价 1200, 不开盒也能当奢侈品直接卖掉'
    source: '据 RemainingItems.cs:88,261-264'
sources:
  - source: '四十七的酿酒商店'
    detail: '夜晚去酿酒商店, 货架上就有一件(坐标 6,11), 基础价 1200; 每次进店补一次货（据 FormalShopLayout.cs:65;FormalShop.cs:283-320）'
related:
  - 'be_void_plum_seed'
  - 'be_stardust_berry_seed'
  - 'be_void_plum_fruit'
  - 'be_stardust_berry_fruit'
  - 'be_premium_blindbox'
notes: '价格 1200, 占 2×2 格; 只出遗光档的两种种子, 比 520 的情思盲盒高一档。(据 RemainingItems.cs:88;RemainingConsumables.cs:172)'
---
