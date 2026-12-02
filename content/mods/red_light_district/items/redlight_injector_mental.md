---
item_id: 'redlight_injector_mental'
mod: red_light_district
title: ''
usage:
  - type: 'drag-target'
    text: '拖到已拥有的人才身上注射（人才与药剂都不能是贩子待售存货）：精神 +30，上限 100，下限 1'
    source: '据 TalentTarget.cs:1346-1358、RldChemInjectors.cs:543-545'
  - type: 'produce'
    text: '在[[redlight_chem_finisher]]里生产：放入装有至少 6ml 精液、未被水打湿的液体容器，配方选本剂后点「产出」，消耗 6ml 精液并当场做一次品质评级'
    source: '据 RedLightChemFinisher.cs:33、467-490 与 RldChemInjectors.cs:319-329'
  - type: 'risk'
    text: '药效按纯度百分比掷骰，失败时药剂照样消耗；对已死亡人才也不生效。本剂没有状态门槛，精神已接近满值时使用会浪费大部分效果'
    source: '据 RldChemInjectors.cs:490-545'
sources:
  - source: '化学制剂成型机'
    detail: '在[[redlight_chem_finisher]]中投入 6ml 精液产出；源码里没有别的获取途径'
    probability: '原料足量且容器干燥即产出（据 RedLightChemFinisher.cs:428-465）'
related:
  - 'redlight_chem_finisher'
  - 'redlight_semen_vial'
  - 'redlight_injector_lactation'
  - 'redlight_injector_hymen'
notes: '精神低于 50 会带上低精神状态，本剂是少数能直接补精神的道具；精神低于 50 会带上低精神状态；被指名一晚随机扣 30～50 精神，本剂可用于抵消这笔消耗（据 TalentSystem.cs:2267、PatronSystem.cs:2757-2762）。'
---
