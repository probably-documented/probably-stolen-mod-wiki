---
item_id: 'rld_talent_intel_yanzhi'
mod: red_light_district
title: ''
usage:
  - type: 'consume'
    text: '在灯牌菜单的「调查」窗口勾选本件，与其它被勾选的情报一起消耗，另付 100 信用点，合成一份「人才的情报(已调查)」；合成品的名称会记下这次的类别组合，例如「已调查·颜值+处」'
    source: '据 TalentIntelUI.cs:329-360、428-523，TalentIntel.cs:632-666'
  - type: 'boss-filter'
    text: '合成后写进出击条件：出手生成的 BOSS 颜值固定落在 80~100；不勾选时是 1~100。选「颜值(小)」只保证 60~100，两个版本互斥，勾一个会自动取消另一个'
    source: '据 BallMinigame.cs:2364，TalentIntelUI.cs:33-39、384-414'
sources:
  - source: '踩点战利品'
    detail: '用 1 份人才的情报(未知) 在灯牌菜单开踩点，打掉地图上的情报靶后，战利品里带回一份随机明细情报，本类是 10 种之一'
    probability: '明细类型 10 选 1，均等（据 BallMinigame.cs:1740-1741）'
related:
  - 'rld_talent_intel_investigated'
  - 'rld_talent_intel_yanzhi_xiao'
  - 'rld_talent_intel_unknown'
notes: '窗口文案把可选项写作「六类明细情报」，但代码里列出的其实是 10 种明细（含三种「(小)」与「少女」），本件是其中之一（据 TalentIntel.cs:111、TalentIntelUI.cs:329-345）。'
---
