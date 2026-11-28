---
item_id: 'redlight_injector_lactation'
mod: red_light_district
title: ''
usage:
  - type: 'drag-target'
    text: '拖到已拥有的人才身上注射（人才与药剂都不能是贩子待售存货）：注射后人才获得[已催乳]，可以拖进[[redlight_milking]]产奶'
    source: '据 TalentTarget.cs:1346-1358、RldChemInjectors.cs:539-541'
  - type: 'produce'
    text: '在[[redlight_chem_finisher]]里生产：放入装有至少 5ml 精液、未被水打湿的液体容器，配方选本剂后点「产出」，消耗 5ml 精液并当场做一次品质评级'
    source: '据 RedLightChemFinisher.cs:33、467-490 与 RldChemInjectors.cs:319-329'
  - type: 'risk'
    text: '药效按纯度百分比掷骰，失败时药剂照样消耗；对已死亡人才也不生效。若人才已处于[已催乳]，使用会被拒绝且药剂不消耗'
    source: '据 RldChemInjectors.cs:443-457、490-534'
sources:
  - source: '化学制剂成型机'
    detail: '在[[redlight_chem_finisher]]中投入 5ml 精液产出；源码里没有别的获取途径，本剂还带 1 级违禁标记'
    probability: '原料足量且容器干燥即产出（据 RedLightChemFinisher.cs:428-465）'
related:
  - 'redlight_chem_finisher'
  - 'redlight_semen_vial'
  - 'redlight_milking'
  - 'rld_lucky_milk_adult'
notes: '催乳只维持到当晚结算：[已催乳]当晚先扣精神（萝莉 20／少女 15／成女 10／熟女 5）与健康 10，随后被清除；榨乳室每天限产一次，产物按人才对应的违禁等级给出四种[[rld_lucky_milk_loli]]之一（据 RldChemInjectors.cs:704-793、MilkingRoom.cs:1830-1888、LuckyMilk.cs:51-56）。'
---
