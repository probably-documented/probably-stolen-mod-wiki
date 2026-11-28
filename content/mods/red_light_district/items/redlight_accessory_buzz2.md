---
item_id: 'redlight_accessory_buzz2'
mod: red_light_district
title: ''
usage:
  - type: 'drag-target'
    text: '拖到人才身上即佩戴,与服装槽互不影响,可与其他配件并存;同一件不能重复佩戴'
    source: '据 TalentAccessory.cs:215-269'
  - type: 'nightly'
    text: '每晚结算时按佩戴件数累加服从(本件 +4),服从上限 100;多件配件的夜间加成叠加计算'
    source: '据 TalentAccessory.cs:474-495 与 TalentSystem.cs:2136'
  - type: 'panel-action'
    text: '在人才面板点「脱下」即可取下并放回背包;配件没有耐久;人才离场或被卖时配件自动退回柜台'
    source: '据 TalentAccessory.cs:271-313、356-396'
sources:
  - source: '缝纫机产出'
    detail: '缝纫机每夜推进进度,满 3 格从 15 套服装与 4 件配件中随机产出一件'
    probability: '19 件等概率,本件约 1/19'
  - source: '数据'
    detail: '价格 80、占 2×2 格、可缝制;同时带 HOUSEHOLD_GOOD 与 WEAPON 类型'
related:
  - 'redlight_sewing'
  - 'redlight_accessory_buzz'
  - 'redlight_accessory_buzz3'
  - 'redlight_accessory_fluffy_tail'
notes: '与「嗡」「嗡嗡嗡」相比只是夜间服从与价格递进;三件可以一起戴在同一名人才身上,服从加成累加。'
---
