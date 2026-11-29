---
item_id: 'disasterday_kyoho_wine'
mod: 'disaster_day'
usage:
  - type: 'sell'
    text: '标价 3000，奢侈品兼酒：店里最能抬估值的一档，卖给收奢侈品的客人或摆柜台都行'
    source: '据 DisasterDayItems.cs:330-340'
  - type: 'story'
    text: '第五章结局落在最佳（1）或革命（2）时，埃莉诺临走前把上层老朋友偷偷送下来的这瓶留给你当谢礼；她原话是留着也只会拿去换子弹'
    source: '据 DisasterDayEvents.cs:3562-3600, :3492-3499, zh.csv:1359-1362'
  - type: 'limit'
    text: '只有这两种结局各有一瓶，灯塔结局与革命失败结局都拿不到，也没有别的来源'
    source: '据 DisasterDayEvents.cs:3562-3600'
sources:
  - source: '埃莉诺的谢礼'
    detail: '结局为 1 或 2 时她多说一段送酒的话，说完直接把酒交给玩家（据 DisasterDayEvents.cs:3562-3600, :3492-3499）'
    probability: '两种结局里固定一瓶'
related:
  - 'disasterday_jiang_gift'
  - 'disasterday_shen_letter'
  - 'xiaowo_auction_century_vintage'
notes: '价格 3000，占 1×4 格，奢侈品兼酒；描述说是别的空间站来的最高级酒（据 DisasterDayItems.cs:330-340, zh.csv:1367-1368）。'
---
