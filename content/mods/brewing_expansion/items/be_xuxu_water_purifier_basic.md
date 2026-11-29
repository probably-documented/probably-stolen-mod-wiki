---
item_id: 'be_xuxu_water_purifier_basic'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '对水容器使用, 把里面的水洗回可用的品质: 每净化 100 ml 扣 1 点耐久, 满耐久 500 点, 一块能洗约 50 L'
    source: '据 zh.csv:392-393;RemainingItems.cs:110,174-177'
  - type: 'process'
    text: '每晚结算时自动回 20 点耐久, 回满 500 为止; 同一天只结算一次, 重复触发不叠加'
    source: '据 RemainingItems.cs:176,409-428'
  - type: 'limit'
    text: '它是净水器不是容器, 自己不装水; 耐久见底只能等夜里慢慢回, 白天没有别的补法, 也没有滤芯可换'
    source: '据 RemainingItems.cs:110,174-177,409-428'
  - type: 'sell'
    text: '基础价 600, 三档净水器里最便宜, 但回耐久也最慢'
    source: '据 RemainingItems.cs:110,152'
sources:
  - source: '四十七的酿酒商店'
    detail: '货架坐标(4,9)有一台, 基础价 600; 旁边两格是同系列的 900 中级与 2000 高级（据 FormalShopLayout.cs:55-57;FormalShop.cs:268-320）'
related:
  - 'be_xuxu_water_purifier_middle'
  - 'be_xuxu_water_purifier_advanced'
  - 'be_qingyun_filter'
  - 'be_clear_water_tank'
  - 'be_xuxu_super_water_bottle'
notes: '价格 600, 占 2×2 格; 耐久上限 500, 每夜回 20, 从空到满要 25 个夜晚; 满耐久能洗 50 L。(据 RemainingItems.cs:110,176,409-428)'
---
