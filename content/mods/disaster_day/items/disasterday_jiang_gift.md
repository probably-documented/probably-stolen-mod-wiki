---
item_id: 'disasterday_jiang_gift'
mod: 'disaster_day'
usage:
  - type: 'use'
    text: '本身就是容器：7×5 格，打开先看到巧克力，再循环塞七种吃的（处理肉、杯面、加工奶酪、li_eat 零食棒、加工牛奶、猫罐头、加工果汁），塞到连续七次放不进去为止'
    source: '据 DisasterDayItems.cs:212-220, DisasterDayEvents.cs:3510-3548, DisasterDayEvents.cs:868'
  - type: 'story'
    text: '第五章收尾、姜智安把谢礼放到柜台那场拿到，不管走哪个结局都给一次；同一场她还转交沈主任托的信，之后要离开一阵子'
    source: '据 DisasterDayEvents.cs:3444-3480, :3483-3490, zh.csv:1327-1334'
  - type: 'sell'
    text: '标价 100，按 FOOD 品类算；里面的东西各有各的价，卖箱子等于把吃的打包卖掉'
    source: '据 DisasterDayItems.cs:218-219'
sources:
  - source: '姜智安的道谢'
    detail: '第五章她道谢的对话结束动作就是给箱子，箱内物品当场生成，不占她自己的库存（据 DisasterDayEvents.cs:3444-3480, :3510-3548）'
    probability: '剧情固定给一个'
related:
  - 'disasterday_jiang_chocolate'
  - 'disasterday_shen_letter'
  - 'disasterday_kyoho_wine'
notes: '价格 100，占 6×4 格；不是锁箱，可以直接打开，只是皮带扣得紧（据 DisasterDayItems.cs:210-221, zh.csv:1365-1366）。'
---
