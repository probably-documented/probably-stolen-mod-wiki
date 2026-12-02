---
item_id: 'be_mid_blindbox'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '双击打开, 得到两颗远来种子: 每一颗都在荔枝、茉莉、青提三种里等概率抽, 两格独立抽, 所以可能两颗落在同一种上'
    source: '据 RemainingConsumables.cs:170,181-185;BrewingSeeds.cs:39-41'
  - type: 'limit'
    text: '盒子得放在自己的容器里才能开; 开出时若没有能放下的空位, 本次不生效, 盒子和已抽出的奖励一并回滚'
    source: '据 RemainingConsumables.cs:202-207,226-304'
  - type: 'sell'
    text: '基础价 150, 不开盒也能当奢侈品直接卖掉'
    source: '据 RemainingItems.cs:86,261-264'
sources:
  - source: '四十七的酿酒商店'
    detail: '夜晚去酿酒商店, 货架坐标(2,11)上就有一件, 基础价 150; 每次进店清掉没买走的存货再重新上货, 买过的那件本次不再补（据 FormalShopLayout.cs:63;FormalShop.cs:267-320）'
related:
  - 'be_lychee_seed'
  - 'be_jasmine_seed'
  - 'be_green_grape_seed'
  - 'be_low_blindbox'
  - 'be_premium_blindbox'
notes: '价格 150, 占 2×2 格; 只出远来档的三种种子, 每颗 1/3, 开出两件后盒子按单位数扣 1 或销毁。(据 RemainingItems.cs:86;RemainingConsumables.cs:170,266-277)'
---
