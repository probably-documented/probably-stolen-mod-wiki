---
item_id: 'redlight_sewing'
mod: red_light_district
title: ''
usage:
  - type: 'machine'
    text: '把一名活着的、属于玩家的人才拖进左侧岗位；不能是贩子待售存货，也不能是当晚已被顾客指名（带星）的人才，而且每台只能有一名在岗'
    source: '据 SewingMachine.cs:804-847、924-959'
  - type: 'process'
    text: '每晚结算时推进进度：普通人才 +1、带[裁缝]特性 +2；进度满 3 就产出一件可缝的服装或配件，余数留到下一次'
    source: '据 SewingMachine.cs:1090-1124、1154-1178'
  - type: 'produce'
    text: '产物优先进右侧 10×4 产物栏，放不下就兜底进仓库或背包，两处都放不下时会被丢弃；没有在岗人才或人才死亡时进度冻结'
    source: '据 SewingMachine.cs:1194-1212、1090-1101'
sources:
  - source: '人才贩子'
    detail: '每天上架，基础售价 100；只有在场台数低于上限时才上架，正常流程里不会无限买'
    probability: '未达上限即上架，不掷骰（据 TalentTrafficker.cs:887-897）'
  - source: '数据'
    detail: '价值 100，外形 3×3，内层 3×4，带囚室家具与免检标签'
    probability: '固定值（据数据与 SewingMachine.cs:14-30、204-290）'
related:
  - 'redlight_prison_cell'
  - 'redlight_clothing_maid'
  - 'redlight_accessory_buzz'
  - 'redlight_shower_room'
notes: '机器数量上限是 1 加玩家存活人才数除以 5 的整数部分，也就是每 5 名人才多解锁 1 台；工厂会拒绝超出上限的创建（据 SewingMachine.cs:186-194、1223-1233）。产出从所有可缝服装与配件里等概率抽取，具体池子由本 mod 的装备与配件表决定（据 SewingMachine.cs:1154-1178）。'
---
