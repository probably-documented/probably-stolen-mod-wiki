---
item_id: 'disasterday_aurora_notes'
mod: 'disaster_day'
usage:
  - type: 'story'
    text: '第五章沈主任那场把它一起交出去才会被说服（ch5_shen_convinced）：主任翻完笔记，把「让狂暴的人睡着、每天少量蓝针」当成救得回来的证据，答应在关门前来找你'
    source: '据 DisasterDayEvents.cs:3245-3265, zh.csv:1198-1206'
  - type: 'learn'
    text: '笔记最后一页的做法：让狂暴病人一直睡着，每天打少量蓝针、不满一支，第七天醒来退回第二阶段；她试了三个人结果都一样——治不好，但还是人'
    source: '据 zh.csv:1075-1076, zh.csv:938-944'
  - type: 'limit'
    text: '只在沈主任那场被收走，没有别的消耗方式；没有它也能交完成版阿斯莫夫，只是说服不了主任'
    source: '据 DisasterDayEvents.cs:3249-3265'
sources:
  - source: '奥罗拉在第四章的来访'
    detail: '第三章她来店里请求算便宜一点，答应「可以，算妳半价」之后，第四章她再来时把笔记留在柜台上；源码的判断是第三章那次选择记为 1，或她来过店里而选择还没落定（据 DisasterDayEvents.cs:1982-1986, :1423-1457, :2253-2270, zh.csv:872-875）'
    probability: '剧情固定给一本'
related:
  - 'disasterday_blue_needle'
  - 'disasterday_asimov_final'
  - 'disasterday_youda_note'
  - 'disasterday_berserk_guide'
notes: '价格 0，占 2×3 格，带重要物品标记；它是给主任看的证据，不是能读给客人看的指南（据 DisasterDayItems.cs:139, :353-364）。'
---
