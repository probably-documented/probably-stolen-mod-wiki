---
item_id: 'redlight_milking'
mod: red_light_district
title: ''
usage:
  - type: 'machine'
    text: '把处于[已催乳]或泌乳期、当天还没产过奶的人才拖进左侧人才栏，房间自动榨乳；左侧只能放一名人才，已有在岗人才时再拖入会被拒绝'
    source: '据 MilkingRoom.cs:1788-1810、1951-1973、RldChemInjectors.cs:539-541'
  - type: 'machine'
    text: '产物写进右侧 10×4 产物栏，只能取出、不能放入；产物栏写不进去时本次判定失败，但不消耗当天的产奶次数'
    source: '据 MilkingRoom.cs:693-704、1879-1911'
  - type: 'produce'
    text: '乳汁档位按人才违禁等级查表：序号等于 3 减去违禁等级（夹在 0 到 3），对应好运乳汁的熟女、成女、少女、萝莉四档'
    source: '据 MilkingRoom.cs:1825-1842、LuckyMilk.cs:66-72'
sources:
  - source: '人才贩子'
    detail: '每天上架，基础售价 100；玩家已拥有榨乳室时当天不再上架，所以正常只能买到一台'
    probability: '未拥有即上架，不掷骰（据 TalentTrafficker.cs:907-915）'
  - source: '数据'
    detail: '价值 100，外形 3×4，分类为机器，带囚室家具与免检标签'
    probability: '固定值（据数据与 MilkingRoom.cs:14-32、722-750）'
related:
  - 'redlight_injector_lactation'
  - 'rld_lucky_milk_loli'
  - 'rld_lucky_milk_teen'
  - 'rld_lucky_milk_adult'
  - 'redlight_prison_cell'
notes: '同一名人才每天只产一次，产过就按天去重跳过（据 MilkingRoom.cs:1819-1823）。产奶动画 24 帧、0.25 秒一帧，第 22 帧才真正结算（据 MilkingRoom.cs:36-50、MilkingRoomVfxDriver.cs:236-246）。[已催乳]当晚结算后会被清掉，泌乳期则每晚减 1 天（据 RldChemInjectors.cs:755-774）。'
---
