---
item_id: 'rld_talent_intel_investigated'
mod: red_light_district
title: ''
usage:
  - type: 'consume'
    text: '在灯牌菜单点「出手」，从已调查情报里选一枚作为 BOSS 目标；一次消耗 300 信用点，每天只能出手 1 次'
    source: '据 TalentIntelUI.cs:564-735、737-808'
  - type: 'boss-filter'
    text: '情报名称里的类别就是 BOSS 的生成条件：颜值、身材、气质、「(小)」、处、萝莉或少女、特性都从名字里读出来'
    source: '据 BallMinigame.cs:2094-2095、2360-2415'
  - type: 'progress'
    text: '同一枚情报的 BOSS 用固定种子生成，血量可以跨天保留：没打死就记下剩余血量，第二天能接着打；打死了才算击败并消耗本件'
    source: '据 BallMinigame.cs:2192-2205、2493-2511、1080-1095'
  - type: 'reward'
    text: '击败后 BOSS 会转成一件人才物品进入战利品；当天的出手次数也一并用在这一次上'
    source: '据 BallMinigame.cs:1085、2524-2600，TalentIntelUI.cs:773-789'
sources:
  - source: '调查合成'
    detail: '在灯牌「调查」窗口勾选若干明细情报，付 100 信用点合成；名称按所选类别拼接，例如「人才的情报(已调查)·颜值+处」'
    probability: '至少勾选一种且信用点足够即合成（据 TalentIntelUI.cs:428-523，TalentIntel.cs:632-666）'
related:
  - 'rld_talent_intel_unknown'
  - 'rld_talent_intel_yanzhi'
  - 'rld_talent_intel_texing'
  - 'rld_talent_intel_shaonv'
notes: '它是 2×2 的大张情报，价值定为 100；合成时会写入一个随机进度键与 BOSS 种子，所以同名的两份情报打的是两个不同的 BOSS（据 TalentIntel.cs:197、632-666）。'
---
