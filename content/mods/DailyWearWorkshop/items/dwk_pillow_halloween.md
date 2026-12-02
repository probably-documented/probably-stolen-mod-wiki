---
item_id: 'dwk_pillow_halloween'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'use'
    text: '右键使用会消耗 1 个枕头，获得「精力充沛」：下次开门起购买价格降低 10%、售卖收益提高 10%，当天有效，过夜后结束'
    source: '据 DailyWearKitchen/PillowExpansion.cs:140-168、DailyWearKitchen/PillowExpansion.cs:479-496、DailyWearKitchen/PillowRules.cs:19-27'
  - type: 'limit'
    text: '它和其他枕头共用同一个加成槽；同时使用多个枕头时只取最大的百分比，不会把 5% 与 10% 相加'
    source: '据 DailyWearKitchen/PillowExpansion.cs:163-167'
  - type: 'limit'
    text: '数据描述写「使用后在第二天增加 10% 交易增益」；源码是按「下次开门起」生效，如果当天门已经开过，实际就落到第二天，当天结束即失效'
    source: '据 DailyWearKitchen/PillowExpansion.cs:163-168、DailyWearKitchen/PillowExpansion.cs:479-496'
sources:
  - source: '南瓜大盗'
    detail: '电脑本地日期在 10 月 26 日至 11 月 5 日之间时，丝袜大盗会以南瓜大盗身份出现；每次到访固定摆 1 个万圣节枕头和 10 份随机糖果'
    probability: '当季每次到访 1 个（据 DailyWearKitchen/Visitors.cs:537-541、DailyWearKitchen/ThiefAppearance.cs:12-40）'
  - source: '无其它进货渠道'
    detail: '夜间店铺、日用品商人和枕头盲盒都不出这一款；盲盒只从普通枕头套里抽'
    probability: '不在枕头盲盒的产出表里（据 DailyWearKitchen/PillowExpansion.cs:376-405、DailyWearKitchen/PillowData.cs:103-121）'
related:
  - 'dwk_pillow_plain'
  - 'dwk_pillow_blind_box'
  - 'dwk_halloween_candy_01'
  - 'dwk_pillow_leopard'
notes: '它是限时商品：南瓜大盗只在 10/26 到 11/5 出现，错过要等一年；枕头本身是一次性消耗品（据 DailyWearKitchen/ThiefAppearance.cs:12-40）。'
---
