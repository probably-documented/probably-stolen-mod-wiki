---
item_id: 'disasterday_berserk_guide'
mod: 'disaster_day'
usage:
  - type: 'use'
    text: '放进可激活槽位点开，弹出灯塔的辨别页：皮肤灰白浮出黑色血管、眼睛布满血丝、嘴角与下巴带血；外加讲话断断续续、无缘无故发笑、一直说很热，看到就打防疫专线 11902、不要开玻璃'
    source: '据 DisasterDayItems.cs:421-428, DisasterDayRageGuide.cs:73-150, zh.csv:1070-1074'
  - type: 'story'
    text: '第四章店里第一个狂暴客人被救下后，军方把这张纸塞给你；第四章重开时只要那场已判定成功，每天开店都会补发一张'
    source: '据 DisasterDayEvents.cs:2420-2444, :1988-1993, zh.csv:1009-1011'
  - type: 'limit'
    text: '只是纸面指南：没有它在游戏里照样会遇到狂暴客人，区别是玩家不知道要打专线，手边也没有这张纸可查'
    source: '据 DisasterDayItems.cs:411-430'
sources:
  - source: '救下第一个狂暴客人'
    detail: '第四章那场狂暴客人是军方安排的对峙，按专线叫人来救下之后由军人转交（据 DisasterDayEvents.cs:2420-2444, zh.csv:1009-1011）'
    probability: '剧情固定给一张'
related:
  - 'disasterday_rage_guide'
  - 'disasterday_mania_guide'
  - 'disasterday_aurora_notes'
  - 'disasterday_wanted_youda'
notes: '价格 50，占 2×2 格；带指南纸标签与重要物品标记。狂暴症是最后一个阶段，前两级各有自己的指南（据 DisasterDayItems.cs:417-421, zh.csv:183-187, zh.csv:1070）。'
---
