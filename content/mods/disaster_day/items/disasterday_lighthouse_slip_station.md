---
item_id: 'disasterday_lighthouse_slip_station'
mod: 'disaster_day'
usage:
  - type: 'use'
    text: '点开是「灯塔防疫中心通知」的道谢版：「感谢你的帮助。昨晚检疫站的每一个判断都是正确的。这份物品就当是我们的感谢。」'
    source: '据 DisasterDayLighthouseSlip.cs:16-51, zh.csv:252'
  - type: 'story'
    text: '只在检疫站完美的一晚之后出现：当晚判定过至少一个人、且一次都没按错（把病人放过去也算一次按错），次日开店连同 3 袋不知名的血液一起送来，并加 10 点灯塔声望'
    source: '据 DisasterDayEvents.cs:1036-1044, DisasterDayLighthouse.cs:362-379, StationDirector.cs:541-546, :664-668'
  - type: 'limit'
    text: '同一个夜里只记一次：结算按日期去重，一晚加班只能换一张，重复值同样的班不会叠加'
    source: '据 DisasterDayEvents.cs:1036-1040'
sources:
  - source: '检疫站完美的一晚'
    detail: '夜间值班队列走完时结算，判定数大于 0 且错误数为 0 才算完美；把手上有病的客人放行同样计一次错误，所以「全放行」拿不到这张单子（据 DisasterDayEvents.cs:1036-1044, StationDirector.cs:541-546, :664-700）'
    probability: '每次完美值班一张'
related:
  - 'disasterday_unknown_blood'
  - 'disasterday_lighthouse_slip_right'
  - 'disasterday_lighthouse_slip_cold'
  - 'disasterday_mania_guide'
notes: '价格 0，占 2×1 格；四张通知单同名同图，这张是唯一与通报无关的一张，只认检疫站的值班结果（据 DisasterDayItems.cs:464-480, zh.csv:230-231）。'
---
