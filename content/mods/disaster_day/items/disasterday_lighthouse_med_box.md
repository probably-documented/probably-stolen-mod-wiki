---
item_id: 'disasterday_lighthouse_med_box'
mod: 'disaster_day'
usage:
  - type: 'use'
    text: '和白色医疗箱同一个外形、同样的 6×4 格与 7×5 内部空间，但没有锁，也不带危害等级：收到就能直接打开往里塞医疗用品，当普通收纳箱用'
    source: '据 DisasterDayItems.cs:196-208'
  - type: 'sell'
    text: '标价 200，只登记医疗品类；剧情箱名单只认白色医疗箱与灯塔二级样本箱，所以它不在名单里，可以正常摆上柜台，也能卖给回收站'
    source: '据 DisasterDayItems.cs:92-95, :196-208, DisasterDay_RepoEligible_Patch.cs:9-12'
  - type: 'story'
    text: '序章暴躁症封锁时来送指南的军方军人按军事好感给回礼，好感满 2 点才连这只箱子一起给，而且箱子交到你手上时已经装满蓝血袋和黑针'
    source: '据 DisasterDayEvents.cs:6142-6188, zh.csv:168-173'
sources:
  - source: '军方军人的谢礼'
    detail: '送暴躁症辨别指南的那位军人，好感 2 点以上给一只塞满蓝血袋与黑针的灯塔通用医疗箱；好感 1 点只给两支黑针和一支免疫宁，0 点只留指南；这场访客被错过时，下次开店会补发（据 DisasterDayEvents.cs:6142-6188, :5005-5018, zh.csv:168-178）'
    probability: '军事好感满 2 点时固定给一箱'
related:
  - 'white_med_box'
  - 'disasterday_lh_bandage'
  - 'disasterday_lh_antibiotic'
  - 'disasterday_rage_guide'
notes: '价格 200，占 6×4 格；和白色医疗箱长得几乎一样，区别是这只没有锁、没有危害等级、也不吃军队搜查，装的东西还是灯塔自己的蓝血袋与黑针（据 DisasterDayItems.cs:196-208, :97-121）。'
---
