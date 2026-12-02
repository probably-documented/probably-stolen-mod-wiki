---
item_id: 'disasterday_lighthouse_slip_cold'
mod: 'disaster_day'
usage:
  - type: 'use'
    text: '点开同样是「灯塔防疫中心通知」的版面，正文只有两句：「你的通报正确。你只是做了该做的事。」——照样是报对了，但没有谢意，也没有随信附的东西'
    source: '据 DisasterDayLighthouseSlip.cs:16-51, zh.csv:223, zh.csv:251'
  - type: 'limit'
    text: '灯塔声望掉到 -20 或更低时，报对换来的就是这一版：原本的谢礼单换成冷淡版，不知名的血液也不再附，因为 -20 正是「冷淡回应」这一档的起点'
    source: '据 DisasterDayLighthouse.cs:386-402, :40-42, zh.csv:278-280'
  - type: 'limit'
    text: '声望继续跌破 -40 就更彻底：专线直接拒接，连通报这一步都走不完，所以这张冷淡版是「还能打通、但已经不被当自己人」的那段区间'
    source: '据 DisasterDayLighthouse.cs:219-222, :42'
sources:
  - source: '声望跌破 -20 后的正确通报'
    detail: '结算时先看声望是否高于 -20：高于就发谢礼版，不高于就把同一张正确回执换成这一版，血液一并取消（据 DisasterDayLighthouse.cs:386-396）'
    probability: '每次报对一张，只要声望 ≤ -20'
related:
  - 'disasterday_unknown_blood'
  - 'disasterday_lighthouse_slip_right'
  - 'disasterday_lighthouse_slip_station'
  - 'disasterday_rage_guide'
notes: '价格 0，占 2×1 格；四张通知单同名同图，这张的差别只在正文与「没附血液」上。声望门槛是 -20 与 -40 两级，对应「冷淡回应」和「拒绝受理」（据 DisasterDayItems.cs:464-480, DisasterDayLighthouse.cs:40-42, zh.csv:278-281）。'
---
