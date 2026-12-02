---
item_id: 'rld_talent_intel_unknown'
mod: red_light_district
title: ''
usage:
  - type: 'consume'
    text: '在灯牌菜单点「踩点」，消耗 1 份本件开启弹珠小游戏；没有本件时按钮会提示缺少，无法开始'
    source: '据 TalentIntelUI.cs:64-69、163-197，BallMinigame.cs:1662-1695'
  - type: 'risk'
    text: '踩点一开始本件就被扣掉，中途退出或小游戏失败也不会退回'
    source: '据 BallMinigame.cs:1678-1696'
  - type: 'count'
    text: '灯牌只统计玩家已拥有的数量：主库存、前后背包、展示柜里的才算，贩子货架上待售的不计入'
    source: '据 TalentIntel.cs:300-351'
sources:
  - source: '人才贩子每日上架'
    detail: '贩子每天随人才一起上架 1 份，价值定为 100；买下前带存货标记，不能直接用'
    probability: '每天 1 份，买下即得（据 TalentTrafficker.cs:834-859）'
related:
  - 'rld_talent_intel_investigated'
  - 'rld_talent_intel_yanzhi'
  - 'rld_talent_intel_texing'
notes: '踩点战利品里的明细情报也来自这一份消耗：花掉 1 份未知情报，换回 1 份随机的明细情报（据 BallMinigame.cs:1740-1741）。'
---
