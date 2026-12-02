---
item_id: 'gsx_faction_letter'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '在格子里激活打开信纸界面，标题和正文按送信阵营取值：革命军是“致商店——革命军”、治安部是“治安部：感谢信”、黑市是“维克丝留”，三封正文各不相同。'
    source: '据 FactionArms.cs:635-663；zh.csv:890-895'
  - type: 'story'
    text: '第 10 天起、市场委托解锁后，三阵营会在电脑上轮流发枪械批量委托；买下店铺后，你交货积分最高且领先第二名至少 4 分的阵营会在次日上门道谢，对话三句结束把信交给你，并给该阵营 15 点声望。'
    source: '据 FactionArms.cs:41-55、FactionArms.cs:468-509、FactionArms.cs:532-594'
  - type: 'limit'
    text: '条件不够就不发：要有已付清的店铺、总积分至少 12、且比第二名多 4 分；积分不够就继续交货等下一次。'
    source: '据 FactionArms.cs:487-492、FactionArms.cs:494-509'
  - type: 'limit'
    text: '信价值 0，不能卖；当时店里放不下会记成待发，第二天开门再塞一次。'
    source: '据 FactionArms.cs:219-232、FactionArms.cs:596-633、FactionArms.cs:641'
sources:
  - source: '阵营武装终局'
    detail: '买下店铺后，交货最多的阵营会来道谢；三句对话结束发信，同时把该阵营声望加 15。（据 FactionArms.cs:532-594）'
related:
  - 'gsx_commission_slip'
  - 'gsx_vex_card'
  - 'gsx_patron_slip'
  - 'gsx_gunsmith_guide'
notes: '价值 0、DOCUMENT；图标借用原版 Items/items_misc/slip，没有自己的贴图；SLIP_TITLE 与 SLIP_BODY 两个标签存标题和正文（据 FactionArms.cs:637-641、FactionArms.cs:651-663）。'
---
