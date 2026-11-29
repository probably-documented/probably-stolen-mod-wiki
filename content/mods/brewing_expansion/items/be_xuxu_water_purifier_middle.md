---
item_id: 'be_xuxu_water_purifier_middle'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '对水容器使用, 每净化 100 ml 扣 1 点耐久; 耐久上限 600 点, 满耐久能洗约 60 L, 比初级的 50 L 多一成'
    source: '据 zh.csv:394-395;RemainingItems.cs:111,174-177'
  - type: 'process'
    text: '每晚结算时自动回 30 点耐久, 回满 600 为止; 同一天只结算一次'
    source: '据 RemainingItems.cs:176,409-428'
  - type: 'limit'
    text: '和初级一样没有滤芯可换: 用光只能等夜里回, 回满要 20 个夜晚; 也不能当储水容器'
    source: '据 RemainingItems.cs:111,174-177,409-428'
  - type: 'sell'
    text: '基础价 900, 正好是初级(600)的一点五倍, 耐久上限也从 500 涨到 600'
    source: '据 RemainingItems.cs:110-111,152'
sources:
  - source: '四十七的酿酒商店'
    detail: '货架坐标(6,9)有一台, 基础价 900; 左边 600 的初级、右边 2000 的高级各占一格（据 FormalShopLayout.cs:55-57;FormalShop.cs:268-320）'
related:
  - 'be_xuxu_water_purifier_basic'
  - 'be_xuxu_water_purifier_advanced'
  - 'be_ninglu_filter'
  - 'be_clear_brew_water_bucket'
  - 'be_xuxu_super_water_bottle'
notes: '价格 900, 占 2×2 格; 耐久上限 600, 每夜回 30, 从空到满要 20 个夜晚; 满耐久能洗 60 L。(据 RemainingItems.cs:111,176,409-428)'
---
