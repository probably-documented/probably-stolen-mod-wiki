---
item_id: 'be_qingyun_filter'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '模板取自原版 water_filter, 载入时挂上 WATER_FILTER 600 并把耐久设成 600/600/600; 当滤芯装进净水设备后按原版过滤规则扣耐久, 耐久见底就报废'
    source: '据 RemainingItems.cs:48,167-173'
  - type: 'process'
    text: '自己的店里有它时, 每个有效夜晚自动回 60 点耐久, 同一天只结算一次, 回满即止; 因此一块能撑很久'
    source: '据 RemainingItems.cs:409-428'
  - type: 'sell'
    text: '基础价 800, 定价模式设为按耐久折算(DURABILITY_PRICING_MODE_TAG 1), 剩余耐久越高卖得越接近 800; 也可以直接当奢侈品卖'
    source: '据 RemainingItems.cs:48,152,168-169'
  - type: 'limit'
    text: '三档滤芯里最低: 青筠 600 耐久每晚回 60, 凝露 800 每晚回 80, 莺飞 1000 每晚回 100; 越高级越耐用也越贵'
    source: '据 RemainingItems.cs:48-50'
sources:
  - source: '四十七的酿酒商店'
    detail: '夜晚进店, 滤芯那一排有它(坐标 10,9), 基础价 800; 每次进店补一次货（据 FormalShopLayout.cs:58;FormalShop.cs:283-320）'
related:
  - 'be_ninglu_filter'
  - 'be_yingfei_filter'
  - 'be_clear_brew_water_bucket'
  - 'be_xuxu_water_purifier_basic'
  - 'be_clear_water_tank'
notes: '价格 800, 占 1×3 格; 类型 LUXURY_ITEM, 耐久上限 600, 每晚回 60。(据 RemainingItems.cs:48,167-173,409-428)'
---
