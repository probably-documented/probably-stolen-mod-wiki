---
item_id: 'disasterday_lighthouse_slip_right'
mod: 'disaster_day'
usage:
  - type: 'use'
    text: '放进可激活槽位点开，弹出「灯塔防疫中心通知」，正文是「感谢你的通报。我们不方便直接给予金钱，这份物品就当是我们的谢意。」，落款盖着灯塔的章；面板直接复制游戏里那张通知单，只换贴图、标题与正文'
    source: '据 DisasterDayItems.cs:464-480, DisasterDayLighthouseSlip.cs:16-51, :72-96, zh.csv:223-224'
  - type: 'sell'
    text: '标价 0，占 2×1 格，只有文件品类、没有重要物品标记，也不像其他剧情纸片那样被钉在背包里，随时能丢'
    source: '据 DisasterDayItems.cs:464-478'
  - type: 'story'
    text: '每报对一个染病客人给一张；报对本身加 10 点灯塔声望，随信还附 1 袋不知名的血液，声望到 80 及以上时附 2 袋'
    source: '据 DisasterDayLighthouse.cs:380-406, :36-38'
sources:
  - source: '通报正确的回执'
    detail: '打 11902 通报客人后，隔天开店结算：声望还高于 -20 时发这张单子，并按声望给 1 或 2 袋不知名的血液；剧情线人 Kyle 的通报走另一条路，不生成回执（据 DisasterDayLighthouse.cs:261-303, :368-407）'
    probability: '每次报对一张'
related:
  - 'disasterday_unknown_blood'
  - 'disasterday_lighthouse_slip_cold'
  - 'disasterday_lighthouse_slip_wrong'
  - 'disasterday_rage_guide'
notes: '价格 0，占 2×1 格；四种通知单共用一张贴图、同一个名字与同一段物品描述，只有点开后的正文不同，混在背包里从图标上分不出来（据 DisasterDayItems.cs:464-480, zh.csv:230-231）。'
---
