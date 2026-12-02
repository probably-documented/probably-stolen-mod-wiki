---
item_id: 'redlight_accessory_buzz3'
mod: red_light_district
title: ''
usage:
  - type: 'drag-target'
    text: '拖到人才身上即佩戴,不占服装槽,可与其他配件同时佩戴;同一件不能给同一人重复戴'
    source: '据 TalentAccessory.cs:215-269'
  - type: 'nightly'
    text: '每晚结算时按佩戴件数累加服从(本件 +5,是三件嗡系列里最高的),服从上限 100'
    source: '据 TalentAccessory.cs:474-495 与 TalentSystem.cs:2136'
  - type: 'panel-action'
    text: '在人才面板点「脱下」即可取下并放回背包;配件无耐久、不会损坏;人才离场或被卖时自动退回柜台'
    source: '据 TalentAccessory.cs:271-313、356-396'
sources:
  - source: '缝纫机产出'
    detail: '缝纫机每夜推进进度,满 3 格从 15 套服装与 4 件配件中随机产出一件;[裁缝]可加快进度'
    probability: '19 件等概率,本件约 1/19'
  - source: '数据'
    detail: '价格 100、占 2×2 格、可缝制;同时带 HOUSEHOLD_GOOD 与 WEAPON 类型'
related:
  - 'redlight_sewing'
  - 'redlight_accessory_buzz'
  - 'redlight_accessory_buzz2'
  - 'redlight_accessory_fluffy_tail'
notes: '本件是纯服从向配件里夜间加成最高的一件;和三件套其余两件一起戴,一晚合计可加 12 点服从。'
---
