---
item_id: 'disasterday_youda_card'
mod: 'disaster_day'
usage:
  - type: 'story'
    text: '第五章乔治奥第二次来访（约 D+11）时把卡放到柜台上：他说卖卡的人还不知道这是什么，是他用好价钱换回来的，自己不会用，让你去问认识灯塔的人；对话结束时卡进你手里，只给一次'
    source: '据 DisasterDayEvents.cs:3030-3045, zh.csv:1110-1115'
  - type: 'story'
    text: '姜智安来问「有没有什么东西……至少能给我」时，柜台里同时有这张卡和蓝色样本箱才会出现「把卡跟样本箱交给姜智安」；她刷卡再输入实验室密码开箱，箱子和卡一起消失，换成完成版阿斯莫夫与尤大的纸条'
    source: '据 DisasterDayEvents.cs:3074-3096, :2645-2667, zh.csv:1175-1188'
  - type: 'limit'
    text: '光有卡打不开蓝箱：开箱选项的启用条件要求箱子和卡同时在手，缺一样就不出现，卡本身也没有开锁或别的用途'
    source: '据 DisasterDayEvents.cs:3083, DisasterDayItems.cs:252-262'
sources:
  - source: '乔治奥的打听'
    detail: '第五章他跑了好几个摊子、问了好多老朋友，总算找到这张灯塔研究部识别卡；用很高的价钱换回来，还说这次的人情他记下了（据 DisasterDayEvents.cs:3030-3045, zh.csv:1110-1115）'
    probability: '剧情固定一张'
related:
  - 'disasterday_lighthouse_box'
  - 'disasterday_youda_note'
  - 'disasterday_asimov_final'
  - 'disasterday_wanted_youda'
notes: '价格 0，占 2×2 格；没有品类，带重要物品标记与灯塔厂商标记（据 DisasterDayItems.cs:252-262）。'
---
