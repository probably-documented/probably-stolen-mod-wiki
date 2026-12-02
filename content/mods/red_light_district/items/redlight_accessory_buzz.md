---
item_id: 'redlight_accessory_buzz'
mod: red_light_district
title: ''
usage:
  - type: 'drag-target'
    text: '拖到人才身上即佩戴,不占服装位,可以和其它配件同时戴;同一件不能给同一人重复佩戴'
    source: '据 TalentAccessory.cs:215-269'
  - type: 'nightly'
    text: '每晚结算时按佩戴件数累加服从(本件 +3),服从上限 100;多件配件的夜间加成会叠加'
    source: '据 TalentAccessory.cs:474-495 与 TalentSystem.cs:2136'
  - type: 'panel-action'
    text: '在人才面板点「脱下」即可取下并放回背包;配件没有耐久,不会磨损;人才离场或被卖出时,佩戴中的配件会自动退回柜台'
    source: '据 TalentAccessory.cs:271-313、356-396'
sources:
  - source: '缝纫机产出'
    detail: '缝纫机每晚推进进度,满 3 格从 15 套服装与 4 件配件中随机产出一件;带[裁缝]特质的人才进度更快'
    probability: '19 件等概率,本件约 1/19'
  - source: '数据'
    detail: '价格 60、占 2×2 格、可缝制;源码把它同时标成 HOUSEHOLD_GOOD 与 WEAPON 两类'
related:
  - 'redlight_sewing'
  - 'redlight_accessory_buzz2'
  - 'redlight_accessory_buzz3'
  - 'redlight_accessory_fluffy_tail'
notes: '三件「嗡」系列只有夜间服从数值与价格不同,佩戴规则完全一样;配件不占服装槽,也不会因指名损耗。'
---
