---
item_id: 'disasterday_eod_bomb'
mod: 'disaster_day'
usage:
  - type: 'story'
    text: '拿到它就是爆炸结局的倒计时：把灯塔二级样本箱（危害等级 2）摆上柜台卖给客人，防爆兵进来收走样品、按站内危害记 1300 点罪、锁住柜台，然后把炸药留下并当场引爆——结局「被上层处理掉了」'
    source: '据 DisasterDayEvents.cs:5159-5175, :5194-5229, :798, zh.csv:481-489'
  - type: 'limit'
    text: '没有第二种用法：源码没给它激活、放置或拆除的效果，价格 0，只是那场结局里的凭证'
    source: '据 DisasterDayItems.cs:304-315'
sources:
  - source: '防爆兵'
    detail: '只有把危害等级 2 的箱子（灯塔二级样本箱）摆上柜台才触发；样品被收走后防爆兵把炸药交给你，没有拒绝的分支（据 DisasterDayEvents.cs:5067-5070, :5159-5175, :5214-5228）'
    probability: '条件触发，必得一件'
related:
  - 'disasterday_lighthouse_box'
  - 'white_med_box'
  - 'disasterday_lighthouse_med_box'
notes: '价格 0，占 3×3 格；军械兼弹药却拆不掉，也放不回去，属于一次性剧情道具（据 DisasterDayItems.cs:304-315, zh.csv:486-489）。'
---
