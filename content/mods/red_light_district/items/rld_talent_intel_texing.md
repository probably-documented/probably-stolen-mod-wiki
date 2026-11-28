---
item_id: 'rld_talent_intel_texing'
mod: red_light_district
title: ''
usage:
  - type: 'consume'
    text: '在灯牌菜单的「调查」窗口勾选本件，与其它被勾选的情报一起消耗，另付 100 信用点，合成一份「人才的情报(已调查)」；合成品的名称会记下这次的类别组合，例如「已调查·特性+颜值」'
    source: '据 TalentIntelUI.cs:329-360、428-523，TalentIntel.cs:632-666'
  - type: 'boss-filter'
    text: '合成后写进出击条件：出手生成的 BOSS 会带上 1~2 条随机正面特性，从 15 条正面特性里抽，不会抽到负面特性'
    source: '据 BallMinigame.cs:2403-2415，TalentData.cs:113-117'
sources:
  - source: '踩点战利品'
    detail: '用 1 份人才的情报(未知) 在灯牌菜单开踩点，打掉地图上的情报靶后，战利品里带回一份随机明细情报，本类是 10 种之一'
    probability: '明细类型 10 选 1，均等（据 BallMinigame.cs:1740-1741）'
related:
  - 'rld_talent_intel_investigated'
  - 'rld_talent_intel_yanzhi'
  - 'rld_talent_intel_unknown'
notes: '普通人才的特性是从正面 15 条与负面 7 条的总池里抽 2 条；特性情报只把 BOSS 往正面池里带，具体抽到哪两条仍是随机的（据 TalentData.cs:113-119、TalentSystem.cs:1037-1073）。'
---
