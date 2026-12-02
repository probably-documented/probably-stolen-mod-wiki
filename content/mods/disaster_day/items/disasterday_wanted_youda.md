---
item_id: 'disasterday_wanted_youda'
mod: 'disaster_day'
usage:
  - type: 'use'
    text: '放进快捷栏激活就打开通缉令界面：中间那栏换成尤大的通缉单，名字是「尤大」、赏金 4500₵，其余栏位与按钮全部隐藏，只剩关闭按钮'
    source: '据 DisasterDayItems.cs:366-383, DisasterDayWantedPoster.cs:20-47, :123-126'
  - type: 'story'
    text: '第二次隔离时军人上门搜查，选「我会注意看看」就当场收下这张通缉令，并被交代看到穿生化服的人记得通报'
    source: '据 DisasterDayEvents.cs:5349-5360, zh.csv:123-126'
  - type: 'story'
    text: '同一张单子也登记成尤大的通缉标识：通缉人是 disasterday_youda、赏金 4500，之后抓住或举报他走的就是这套'
    source: '据 DisasterDayEvents.cs:5435-5442, DisasterDayWantedPoster.cs:10, :14'
  - type: 'limit'
    text: '那场搜查只有这一个选项给通缉令：把白色医疗箱交出去换 3000₵、只报情报换 1500₵ 都拿不到；整场被跳过时按「我会注意看看」处理，下一次开店补发'
    source: '据 DisasterDayEvents.cs:5317-5360, :4952-4958, :5003-5006'
sources:
  - source: '上层军人的搜查'
    detail: '第二次隔离期间军人上门问有没有见过穿生化服的研究员，说他从上层偷了件有点重要的东西；选「我会注意看看」他把通缉令留下，若这场来访被错过，下一次开店补发（据 DisasterDayEvents.cs:5298-5361, :5028-5031, zh.csv:109-126）'
    probability: '剧情固定一张'
related:
  - 'disasterday_youda_card'
  - 'disasterday_youda_note'
  - 'disasterday_serpico_note'
  - 'white_med_box'
notes: '价格 0，占 2×3 格，DOCUMENT、带重要物品标记与纸质音效；通缉单上的赏金与通缉系统里的赏金同为 4500（据 DisasterDayItems.cs:366-383, DisasterDayWantedPoster.cs:14）。'
---
