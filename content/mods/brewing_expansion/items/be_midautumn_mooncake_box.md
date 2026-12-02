---
item_id: 'be_midautumn_mooncake_box'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '双击开盒, 得到一枚五仁月饼(基础价 815, 占 3×3); 盒子里只有这一件, 没有随机'
    source: '据 RemainingConsumables.cs:177;RemainingItems.cs:97'
  - type: 'limit'
    text: '同样要先放进自己的容器里才能开; 开出来没空位就不生效, 盒子不消耗'
    source: '据 RemainingConsumables.cs:202-207,226-304'
  - type: 'sell'
    text: '盒子本身标价 0, 价值都在月饼上: 月饼能摆柜台卖, 也能留着收藏'
    source: '据 RemainingItems.cs:94,97,152'
sources:
  - source: '中秋盲盒「限定」'
    detail: '中秋盲盒七件里月团礼盒占 30%, 是最好抽的一件; 抽到后还得再开一次盒才拿到月饼（据 RemainingConsumables.cs:176-177）'
    probability: '30%'
related:
  - 'be_wuren_mooncake'
  - 'be_midautumn_blindbox'
  - 'be_midautumn_moon_osmanthus'
  - 'be_midautumn_osmanthus_wine'
notes: '价格 0, 占 2×2 格; 内含五仁月饼基础价 815, 占 3×3。(据 RemainingItems.cs:94,97)'
---
