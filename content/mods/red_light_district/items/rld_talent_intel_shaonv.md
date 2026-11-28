---
item_id: 'rld_talent_intel_shaonv'
mod: red_light_district
title: ''
usage:
  - type: 'consume'
    text: '在灯牌菜单的「调查」窗口勾选本件，与其它被勾选的情报一起消耗，另付 100 信用点，合成一份「人才的情报(已调查)」；合成品的名称会记下这次的类别组合，例如「已调查·少女+气质」'
    source: '据 TalentIntelUI.cs:329-360、428-523，TalentIntel.cs:632-666'
  - type: 'boss-filter'
    text: '合成后写进出击条件：出手生成的 BOSS 固定为少女年龄段，阶段内进度随机 0~9 天；本件与「萝莉」互斥，两者只能选一个'
    source: '据 BallMinigame.cs:2373-2392，TalentIntelUI.cs:38'
sources:
  - source: '踩点战利品'
    detail: '用 1 份人才的情报(未知) 在灯牌菜单开踩点，打掉地图上的情报靶后，战利品里带回一份随机明细情报，本类是 10 种之一'
    probability: '明细类型 10 选 1，均等（据 BallMinigame.cs:1740-1741）'
related:
  - 'rld_talent_intel_investigated'
  - 'rld_talent_intel_luoli'
  - 'rld_talent_intel_unknown'
notes: '少女在游戏里是接在萝莉之后的 10 天年龄段（代码里叫 Teen），原生违禁等级 2；出手时它只把年龄阶段钉在这一档（据 TalentPrison.cs:4062-4082、TalentData.cs:303-312）。'
---
