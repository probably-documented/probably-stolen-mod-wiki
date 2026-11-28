---
item_id: 'rld_talent_intel_chu'
mod: red_light_district
title: ''
usage:
  - type: 'consume'
    text: '在灯牌菜单的「调查」窗口勾选本件，与其它被勾选的情报一起消耗，另付 100 信用点，合成一份「人才的情报(已调查)」；合成品的名称会记下这次的类别组合，例如「已调查·颜值+处」'
    source: '据 TalentIntelUI.cs:329-360、428-523，TalentIntel.cs:632-666'
  - type: 'boss-filter'
    text: '合成后写进出击条件：出手生成的 BOSS 一定带处女标记（不勾选时只有 20% 概率）；而处女会把技巧清零'
    source: '据 BallMinigame.cs:2368-2371'
sources:
  - source: '踩点战利品'
    detail: '用 1 份人才的情报(未知) 在灯牌菜单开踩点，打掉地图上的情报靶后，战利品里带回一份随机明细情报，本类是 10 种之一'
    probability: '明细类型 10 选 1，均等（据 BallMinigame.cs:1740-1741）'
related:
  - 'rld_talent_intel_investigated'
  - 'rld_talent_intel_luoli'
  - 'rld_talent_intel_unknown'
notes: '处情报没有「(小)」版本，也不和其它类别互斥，可以和任意组合叠在一起（据 TalentIntelUI.cs:33-39、TalentIntel.cs:111）。'
---
