---
item_id: 'be_xuxu_water_purifier_advanced'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '对水容器使用, 每净化 100 ml 扣 1 点耐久; 耐久上限 1000 点, 满耐久能洗约 100 L, 是初级的整整两倍'
    source: '据 zh.csv:396-397;RemainingItems.cs:112,174-177'
  - type: 'process'
    text: '每晚结算时自动回 100 点耐久, 回满 1000 为止; 同一天只结算一次, 一晚的回量就顶得上初级五晚'
    source: '据 RemainingItems.cs:176,409-428'
  - type: 'limit'
    text: '仍然没有滤芯槽, 只能靠夜间回耐久; 好在回满只要 10 个夜晚, 从空到满的等待是三档里最短的'
    source: '据 RemainingItems.cs:112,174-177,409-428'
  - type: 'sell'
    text: '基础价 2000, 三档里最贵: 是中级(900)的两倍多、初级(600)的三倍多'
    source: '据 RemainingItems.cs:110-112,152'
sources:
  - source: '四十七的酿酒商店'
    detail: '货架坐标(8,9)有一台, 基础价 2000, 与两款滤芯同一排; 每次进店补一次货（据 FormalShopLayout.cs:55-57;FormalShop.cs:268-320）'
related:
  - 'be_xuxu_water_purifier_basic'
  - 'be_xuxu_water_purifier_middle'
  - 'be_yingfei_filter'
  - 'be_47_love_cup'
  - 'be_xuxu_super_water_bottle'
notes: '价格 2000, 占 2×2 格; 耐久上限 1000, 每夜回 100, 从空到满要 10 个夜晚; 满耐久能洗 100 L。(据 RemainingItems.cs:112,176,409-428)'
---
