---
item_id: 'rld_talent_intel_qizhi_xiao'
mod: red_light_district
title: ''
usage:
  - type: 'consume'
    text: '在灯牌菜单的「调查」窗口勾选本件，与其它被勾选的情报一起消耗，另付 100 信用点，合成一份「人才的情报(已调查)」；合成品的名称会记下这次的类别组合'
    source: '据 TalentIntelUI.cs:329-360、428-523，TalentIntel.cs:632-666'
  - type: 'boss-filter'
    text: '合成后写进出击条件：出手生成的 BOSS 气质抬到 60~100，比完整版的 80~100 低一档；两者互斥，勾本件会自动取消「气质」，反之亦然'
    source: '据 BallMinigame.cs:2366，TalentIntelUI.cs:33-39、384-414'
sources:
  - source: '踩点战利品'
    detail: '用 1 份人才的情报(未知) 在灯牌菜单开踩点，打掉地图上的情报靶后，战利品里带回一份随机明细情报，本类是 10 种之一'
    probability: '明细类型 10 选 1，均等（据 BallMinigame.cs:1740-1741）'
related:
  - 'rld_talent_intel_investigated'
  - 'rld_talent_intel_qizhi'
  - 'rld_talent_intel_unknown'
notes: '「(小)」和完整版价位一样都是 1，区别只在出手时给出的属性下限（据 TalentIntel.cs:212，BallMinigame.cs:2366）。'
---
