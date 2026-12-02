---
item_id: 'disasterday_rage_guide'
mod: 'disaster_day'
usage:
  - type: 'use'
    text: '放进可激活槽位点开，弹出灯塔的辨别页：眼睛泛红、脸颊泛红、皮肤红斑；言行一侧写的是说话特别凶、措辞粗鲁没礼貌、很容易不耐烦、一点小事就发火，末尾注明外观与言行同时对上才算暴躁症'
    source: '据 DisasterDayItems.cs:385-404, DisasterDayRageGuide.cs:132-149, zh.csv:179-187'
  - type: 'story'
    text: '拿到这张纸的那一刻，电话里才会出现灯塔防疫专线 11902；第二天起柜台边还会多出灯塔意见箱，可以查看灯塔声望与那几档待遇'
    source: '据 DisasterDayLighthouse.cs:76-79, :148-176, DisasterDayLighthouseBox.cs:45-65'
  - type: 'story'
    text: '军人的回礼按军事好感分三档：满 2 点给一只装满蓝血袋和黑针的灯塔通用医疗箱，1 点给两支黑针加一支免疫宁，0 点只留这张指南'
    source: '据 DisasterDayEvents.cs:6142-6162, zh.csv:168-178'
  - type: 'limit'
    text: '纸在手上也不代表专线一直通：声望 ≤ -40 会被直接拒接，剧情走完后专线还会从电话里撤掉'
    source: '据 DisasterDayLighthouse.cs:159-164, :219-222'
sources:
  - source: '军方军人送来的指南'
    detail: '序章走完第二次隔离、转入暴躁症封锁时，一位上层军人专程来送这张指南；那场访客没遇上（比如当天没开店），下次开店会补发同样的指南与回礼（据 DisasterDayEvents.cs:6086-6162, :5005-5018, zh.csv:156-178）'
    probability: '剧情固定给一张'
related:
  - 'disasterday_mania_guide'
  - 'disasterday_berserk_guide'
  - 'disasterday_lighthouse_med_box'
  - 'disasterday_unknown_blood'
notes: '价格 50，占 2×2 格；带指南纸标签与重要物品标记，落款是灯塔防疫专线 11902。这张纸同时是灯塔那条支线的开关：没有它就没有热线，也没有意见箱；卖家来不来另看声望，不看这张纸（据 DisasterDayItems.cs:392-401, DisasterDayLighthouse.cs:76-79, DisasterDayLighthouseVisitors.cs:36-50, zh.csv:181-183）。'
---
