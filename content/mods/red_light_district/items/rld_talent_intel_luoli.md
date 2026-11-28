---
item_id: 'rld_talent_intel_luoli'
mod: red_light_district
title: ''
usage:
  - type: 'consume'
    text: '在灯牌菜单的「调查」窗口勾选本件，与其它被勾选的情报一起消耗，另付 100 信用点，合成一份「人才的情报(已调查)」；合成品的名称会记下这次的类别组合，例如「已调查·萝莉+处」'
    source: '据 TalentIntelUI.cs:329-360、428-523，TalentIntel.cs:632-666'
  - type: 'boss-filter'
    text: '合成后写进出击条件：出手生成的 BOSS 固定为萝莉年龄段，阶段内进度随机 0~9 天；本件与「少女」互斥，两者只能选一个'
    source: '据 BallMinigame.cs:2373-2392，TalentIntelUI.cs:38'
sources:
  - source: '踩点战利品'
    detail: '用 1 份人才的情报(未知) 在灯牌菜单开踩点，打掉地图上的情报靶后，战利品里带回一份随机明细情报，本类是 10 种之一'
    probability: '明细类型 10 选 1，均等（据 BallMinigame.cs:1740-1741）'
  - source: '调查合成'
    detail: '在灯牌菜单调查窗口里勾选本件后，也会连同同类明细一起被消耗，换成的已调查情报只带类别名称，不带剩余数量'
    probability: '勾选后必消耗（据 TalentIntelUI.cs:464-489）'
related:
  - 'rld_talent_intel_investigated'
  - 'rld_talent_intel_shaonv'
  - 'rld_talent_intel_unknown'
notes: '萝莉在游戏里是 10 天的年龄段，原生违禁等级 3；出手打下来的萝莉会以这个年龄阶段生成（据 TalentPrison.cs:4062-4082、TalentData.cs:303-312）。'
---
