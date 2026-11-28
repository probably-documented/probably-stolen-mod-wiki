---
item_id: 'redlight_prison_cell'
mod: red_light_district
title: ''
usage:
  - type: 'storage'
    text: '把人才和囚室家具放进去：内层初始 15×4，白名单只接受玩家拥有的[人才]物品与囚室家具，普通货物放不进去'
    source: '据 TalentPrison.cs:131-150、197-219、3313-3318'
  - type: 'upgrade'
    text: '把金属锭拖到囚室上升级：高度不到 24 时先加高 1 格，高到 24 后改为加宽 1 格，直到 21×24 的上限；每次消耗一块金属锭'
    source: '据 TalentPrison.cs:42-44、258-279、624-698'
  - type: 'storage'
    text: '自带免检标签，描述写明不会被治安部查到；夜里关在囚室里的人才不掷逃跑判定，还会被夜间喂食、饮水与自动清洁认领'
    source: '据 TalentPrison.cs:141-150、468-487、3640-3648'
sources:
  - source: '人才贩子'
    detail: '玩家还没有囚室时每天上架一台，价格 100；已经有囚室就不再上架，所以正常只能买一台'
    probability: '未拥有即上架，不掷骰（据 TalentTrafficker.cs:865-886）'
  - source: '数据'
    detail: '价值 100，外形 4×3，分类为储存类家具'
    probability: '固定值（据数据与 TalentPrison.cs:28-44、153）'
related:
  - 'redlight_shower_room'
  - 'redlight_milking'
  - 'redlight_sewing'
  - 'redlight_signboard'
notes: '升级尺寸会存进存档，读档后保留；读到异常尺寸时源码会回退到 15×4 起算（据 TalentPrison.cs:600-620、700-760）。囚室本身带重要、容器、系统等标签，丢弃或出售前要先清空里面的人才。'
---
