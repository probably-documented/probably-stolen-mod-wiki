---
item_id: 'rld_lucky_milk_loli'
mod: red_light_district
title: ''
usage:
  - type: 'consume'
    text: '在背包或货架上直接使用(物品需已拥有)即饮下,消耗一瓶,获得 3 天好运:幸运天数 +3,提示为「幸运值 +75,剩余 N 天」'
    source: '据 LuckyMilk.cs:172-228'
  - type: 'nightly'
    text: '每晚睡觉时好运天数 -1,剩余天数会写进夜间日志,归零后效果结束;同一天连喝多瓶会累加天数'
    source: '据 TalentPatches.cs:532-558 与 LuckyMilk.cs:198-203'
  - type: 'process'
    text: '榨乳室的产物:把处于[已催乳]或泌乳期、且当日尚未产奶的人才放进榨乳室人才栏,按其违禁等级产出对应年龄段的一瓶;本瓶对应萝莉(违禁等级 3)'
    source: '据 MilkingRoom.cs:1788-1911、1826-1843、1919-1949'
  - type: 'contraband'
    text: '本身被标成违禁等级 3 的违禁品,是四瓶里等级最高的一瓶,携带和交易时更敏感;等级由产出人才的年龄段决定,不能后天改动'
    source: '据 LuckyMilk.cs:66-72、153-161 与 MilkingRoom.cs:1826-1843'
sources:
  - source: '榨乳室产出'
    detail: '榨乳室按人才年龄段选瓶:萝莉(违禁 3)对应本瓶,少女 2、成女 1、熟女 0;产物进榨乳室产物栏,只能取出'
    probability: '由人才年龄段决定,不随机:萝莉 → 本瓶'
  - source: '数据'
    detail: '价格 100、占 2×2 格,同时归入 FOOD、BREVAGE、WATER_RATION 三类'
related:
  - 'redlight_milking'
  - 'redlight_injector_lactation'
  - 'rld_lucky_milk_teen'
  - 'rld_lucky_milk_adult'
  - 'rld_lucky_milk_mature'
notes: '同一名人才每天只产一瓶(按天去重);未购买的人才贩子存货不能放进榨乳室;产出的这一瓶描述末尾会追加「来自<人才名>」。'
---
