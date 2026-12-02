---
item_id: 'redlight_shower_room'
mod: red_light_district
title: ''
usage:
  - type: 'drag-target'
    text: '拖入干净的水补充清洁值：纯净度不低于 9600、水量大于 0 的水按 25 ml 换 1 点，清洁值上限 3000；脏水（铁锈水、沟渠水）会被拒绝且不消耗'
    source: '据 ShowerRoom.cs:27-35、1073-1077、1136-1180'
  - type: 'drag-target'
    text: '拖入牙膏、卫生纸、纸巾、洗发水、卫生棉条盒这五类日用品也能加点：按物品基础价值加，基础价值不大于 0 时保底 +1，日用品会被消耗'
    source: '据 ShowerRoom.cs:57、1185-1204'
  - type: 'drag-target'
    text: '把人才拖进 3×4 的沐浴槽洗澡：清洁值每秒扣 60 点、每 1 点换 1 点人才清洁度，最高补到 100；槽里已有人才或清洁值为 0 时进不去'
    source: '据 ShowerRoom.cs:33、1213-1257、1337-1406'
  - type: 'machine'
    text: '面板上的「夜间自动清洁」开关打开后，每晚按人才缺的清洁度扣清洁值补齐，补多少扣多少'
    source: '据 ShowerRoom.cs:147-168、866-1000'
sources:
  - source: '人才贩子'
    detail: '每天上架，基础售价 100；玩家已拥有或场上已有淋浴间时当天不再上架，所以正常只能买到一台'
    probability: '未拥有即上架，不掷骰（据 TalentTrafficker.cs:960-975）'
  - source: '数据'
    detail: '价值 100，外形 3×4，内层 3×4，带囚室家具与免检标签'
    probability: '固定值（据数据与 ShowerRoom.cs:19-29、190-201）'
related:
  - 'redlight_prison_cell'
  - 'redlight_milking'
  - 'redlight_sewing'
notes: '清洁值会写进物品标签，取出再放回不会清零（据 ShowerRoom.cs:795-801）。把淋浴间放进囚室后，囚室里的人才也能被夜间自动清洁认领；放在囚室外的淋浴间只能手洗（据 ShowerRoom.cs:866-950）。'
---
