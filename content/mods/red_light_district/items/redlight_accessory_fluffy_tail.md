---
item_id: 'redlight_accessory_fluffy_tail'
mod: red_light_district
title: ''
usage:
  - type: 'drag-target'
    text: '拖到人才身上即佩戴,佩戴瞬间直接提高气质(本件 +10),可帮人才够到寻欢客的气质门槛;与服装的气质加成叠加'
    source: '据 TalentAccessory.cs:215-269、398-419 与 PatronSystem.cs:3354-3360'
  - type: 'nightly'
    text: '每晚结算时额外加服从(本件 +2),服从上限 100;与其它配件的夜间加成累加'
    source: '据 TalentAccessory.cs:474-495 与 TalentSystem.cs:2136'
  - type: 'panel-action'
    text: '在人才面板点「脱下」即可取下并放回背包,气质加成同时扣回;配件没有耐久;人才离场或被卖时自动退回柜台'
    source: '据 TalentAccessory.cs:271-313、356-396、421-430'
sources:
  - source: '缝纫机产出'
    detail: '缝纫机每夜推进进度,满 3 格从 15 套服装与 4 件配件中随机产出一件'
    probability: '19 件等概率,本件约 1/19'
  - source: '数据'
    detail: '价格 100、占 2×2 格、可缝制;同时带 HOUSEHOLD_GOOD 与 WEAPON 类型'
related:
  - 'redlight_sewing'
  - 'redlight_clothing_dongqu'
  - 'redlight_accessory_buzz'
  - 'redlight_accessory_buzz2'
  - 'redlight_accessory_buzz3'
notes: '四件配件里只有本件带即时气质加成,其余三件只影响夜间服从;气质加成会随脱下或离场返还而撤销。'
---
