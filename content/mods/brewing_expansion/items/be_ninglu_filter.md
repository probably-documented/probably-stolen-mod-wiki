---
item_id: 'be_ninglu_filter'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '装进带滤芯槽的容器当滤芯: 清酿澄水桶、清酿澄水箱、暖心杯、甜心杯、四十七爱心杯都收; 过滤时按净化量掉耐久, 三款水瓶没有滤芯槽'
    source: '据 WaterContainers.cs:11-17,69-72;RemainingItems.cs:51-54,167-173'
  - type: 'process'
    text: '夜里回耐久: 每个夜晚结算时补 80 点, 补到 800 上限为止; 同一天只结算一次, 重复触发不会叠加'
    source: '据 RemainingItems.cs:409-428'
  - type: 'sell'
    text: '基础价 1200, 走耐久计价模式, 耐久掉下去估值也跟着掉; 三款滤芯里它居中(青筠 800 耐久／每夜回 60, 樱绯 2000／回 100)'
    source: '据 RemainingItems.cs:48-50,152,169'
  - type: 'limit'
    text: '它是滤芯不是净水器: 便携净水器那三档自己带耐久和夜间回耐久, 与装在容器里的滤芯是两条线, 不能互换'
    source: '据 RemainingItems.cs:110-112,167-179'
sources:
  - source: '四十七的酿酒商店'
    detail: '夜晚进店, 货架坐标 (11,9), 基础价 1200, 每次进店补一次货; 同一排还有 800 的青筠与 2000 的樱绯（据 FormalShopLayout.cs:58-60;FormalShop.cs:283-320）'
  - source: '可装的容器'
    detail: '八款储水容器里五款带滤芯槽; 60 L 的清酿澄水桶与 30 L 的清酿澄水箱都由 water_pitcher 模板生成, 三款水瓶被摘掉了滤芯槽（据 WaterContainers.cs:11-17,37-52,69-72;RemainingItems.cs:51-54）'
related:
  - 'be_qingyun_filter'
  - 'be_yingfei_filter'
  - 'be_clear_brew_water_bucket'
  - 'be_clear_water_tank'
  - 'be_47_love_cup'
notes: '价格 1200, 占 1×3 格; 耐久上限 800, 每夜回 80, 从空到满要约十个夜晚; 类型只有 LUXURY_ITEM。(据 RemainingItems.cs:49,167-173,409-428)'
---
