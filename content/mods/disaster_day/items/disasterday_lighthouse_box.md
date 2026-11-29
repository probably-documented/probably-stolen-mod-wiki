---
item_id: 'disasterday_lighthouse_box'
mod: 'disaster_day'
usage:
  - type: 'story'
    text: '第五章姜智安来问「有没有什么东西能给我」时，柜台里同时有这只箱子和尤大的识别卡，才会出现「把卡跟样本箱交给姜智安」：她刷卡再按实验室密码开箱，箱子和识别卡一起消失，换成完成版阿斯莫夫与尤大的纸条'
    source: '据 DisasterDayEvents.cs:2645-2665, :3074-3096, zh.csv:1175-1188'
  - type: 'limit'
    text: '玩家自己打不开：它被登记成剧情箱，撬锁判定对它直接返回否，撬棍、开锁器都无效，只能等第五章那场开箱'
    source: '据 DisasterDayItems.cs:92-95, :192, DisasterDay_CanOpenLock_Patch.cs:9-12'
  - type: 'limit'
    text: '摆上柜台当货卖会立刻被当成二级危害物：军人上门收走，治安声望 -100、上层声望 -50、记一条 1300 的罪，卷帘门被锁，最后还排一名 EOD 军人送来军用炸药；它也被排除在回收站可回收之外'
    source: '据 DisasterDayEvents.cs:5067-5071, :5159-5212, DisasterDay_RepoEligible_Patch.cs:9-12, zh.csv:481-484'
  - type: 'story'
    text: '第三章姜智安路过时看到它会单独问一句「那个箱子，是卖的吗」，随后又说没事、只是觉得眼熟；这是箱子和尤大那条线的第一次照面'
    source: '据 DisasterDayEvents.cs:1476-1480, zh.csv:879-880'
sources:
  - source: '尤大告别时留下的蓝箱'
    detail: '可疑的研究员（尤大）回来取白色医疗箱的那场告别，第三段交换把这只蓝箱放到柜台；同一次还会给一支实验用阿斯莫夫，若这场被跳过，下次开店会补发（据 DisasterDayEvents.cs:5406-5432, :5013-5018, zh.csv:289-299）'
    probability: '剧情固定给一个'
related:
  - 'disasterday_asimov_final'
  - 'disasterday_youda_card'
  - 'disasterday_youda_note'
  - 'white_med_box'
notes: '价格 1，占 6×4 格、内部 7×5 格，管制品等级 4；估价行直接显示「预估价值：[ERROR]」，危害提示改写成「灯塔二级危害物」。锁是剧情锁，和白色医疗箱同属一类，两只都不能撬也不能卖回收站（据 DisasterDayItems.cs:82, :179-194, :105-121, DisasterDay_MechanicText_Patch.cs:29-43, zh.csv:311）。'
---
