---
item_id: 'be_premium_blindbox'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '双击打开, 得到两颗情思种子: 每一颗都在桂花种子与杨梅种子之间等概率, 两次独立抽取, 所以可能两颗同种'
    source: '据 RemainingConsumables.cs:171,181-185;BrewingSeeds.cs:42-43'
  - type: 'limit'
    text: '盒子得放在自己的容器里才能开; 开出时若没有能放下的空位, 本次不生效, 盒子也不会被消耗'
    source: '据 RemainingConsumables.cs:202-207,226-285'
  - type: 'sell'
    text: '基础价 520, 不开盒也能当奢侈品直接卖掉'
    source: '据 RemainingItems.cs:87,152,261-263'
sources:
  - source: '四十七的酿酒商店'
    detail: '夜晚去酿酒商店, 盲盒那一排有它(坐标 4,11), 基础价 520; 每次进店补一次货（据 FormalShopLayout.cs:64;FormalShop.cs:283-320）'
related:
  - 'be_osmanthus_seed'
  - 'be_bayberry_seed'
  - 'be_low_blindbox'
  - 'be_mid_blindbox'
  - 'be_afterglow_blindbox'
  - 'be_wine_blindbox'
notes: '价格 520, 占 2×2 格; 只出情思档的两种种子, 比 1200 的遗光盲盒低一档。(据 RemainingItems.cs:87-88;RemainingConsumables.cs:171)'
---
