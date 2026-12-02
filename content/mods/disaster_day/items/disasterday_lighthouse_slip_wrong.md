---
item_id: 'disasterday_lighthouse_slip_wrong'
mod: 'disaster_day'
usage:
  - type: 'use'
    text: '点开是「灯塔防疫中心通知」的训斥版：「你通报错人了。下次眼睛放亮一点，请做出正确的判断。」，没有任何附带物品'
    source: '据 DisasterDayLighthouseSlip.cs:16-51, zh.csv:225'
  - type: 'limit'
    text: '抓错人不会只挨骂：每次错误通报扣 15 点声望，这张单子就是扣分的凭证；热线的判定只看对方有没有被感染，报了一个没病的人也算错'
    source: '据 DisasterDayLighthouse.cs:274-296, :397-402, :22'
  - type: 'story'
    text: '反过来，靠它也能看出自己这一晚的判断出了问题：单子出现说明前一晚至少有一次把健康客人当成病人叫了防疫队'
    source: '据 DisasterDayLighthouse.cs:261-303'
sources:
  - source: '通报错误的回执'
    detail: '通报后隔天开店结算，每一次算作错误的通报发一张，同一次结算里扣 15 点声望（据 DisasterDayLighthouse.cs:368-407, :22）'
    probability: '每次报错一张'
related:
  - 'disasterday_lighthouse_slip_right'
  - 'disasterday_lighthouse_slip_cold'
  - 'disasterday_unknown_blood'
  - 'disasterday_mania_guide'
notes: '价格 0，占 2×1 格；四张通知单同名同图，只看图标分不出对错，必须点开读正文。声望跌到 -40 以下后专线拒接，连错单也不会再寄来（据 DisasterDayItems.cs:464-480, DisasterDayLighthouse.cs:42, :219-222）。'
---
