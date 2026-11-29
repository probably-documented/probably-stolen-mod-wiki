---
item_id: 'disasterday_serpico_note'
mod: 'disaster_day'
usage:
  - type: 'story'
    text: '第二章封锁开始那天塞尔皮科来拜托你给东区旧仓库的人带话；选「我找找看」后他把写着地址和时间的纸条交给你，还叮嘱别让人知道是他写的'
    source: '据 DisasterDayEvents.cs:5803-5865, zh.csv:452-455'
  - type: 'story'
    text: '乔治奥下次来访时选「（把纸条给乔治奥）」，纸条被销毁并记下 georgio_owed_favour；第三章他问蓝针来路时会说「这次的人情，就跟上次的一起算」，不再算一次新人情'
    source: '据 DisasterDayEvents.cs:5867-5897, :1633-1650, zh.csv:460-464, zh.csv:737-739'
  - type: 'story'
    text: '纸条确实送到之后，塞尔皮科下一次来店里会说那天仓库已经空了、灯塔在报告上记了他们一笔，对话结束时塞给你 200₵ 当谢礼'
    source: '据 DisasterDayEvents.cs:5899-5927, zh.csv:426-429'
  - type: 'limit'
    text: '这场来访被跳过时纸条不会留在店里：ResolveSkippedChoices 直接销毁它并当作已经交给乔治奥（georgio_note_choice=1、georgio_owed_favour=1）'
    source: '据 DisasterDayEvents.cs:4935-4945'
sources:
  - source: '塞尔皮科的委托'
    detail: '分局收到灯塔通知、几天后要去东区旧仓库带人，他不想做这件事又没办法自己出面；选「我找找看」才拿到纸条，选「这是你的工作」或「我不想插手」都拿不到（据 DisasterDayEvents.cs:5803-5865, zh.csv:414-425）'
    probability: '该次来访只给一次，别的选择没有纸条'
related:
  - 'disasterday_youda_note'
  - 'disasterday_shen_letter'
  - 'disasterday_wanted_youda'
  - 'disasterday_aurora_notes'
notes: '价格 0，占 2×1 格，DOCUMENT、带重要物品标记与纸质音效；纸条本身只有文本，没有使用效果（据 DisasterDayItems.cs:317-328）。'
---
