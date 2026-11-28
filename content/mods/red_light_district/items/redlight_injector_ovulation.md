---
item_id: 'redlight_injector_ovulation'
mod: red_light_district
title: ''
usage:
  - type: 'drag-target'
    text: '拖到已拥有的人才身上注射（人才与药剂都不能是贩子待售存货）：人才获得[排卵中]，下一次受孕判定必定怀孕'
    source: '据 TalentTarget.cs:1346-1358、RldChemInjectors.cs:547-550'
  - type: 'produce'
    text: '在[[redlight_chem_finisher]]里生产：放入装有至少 20ml 精液、未被水打湿的液体容器，配方选本剂后点「产出」，消耗 20ml 精液并当场做一次品质评级'
    source: '据 RedLightChemFinisher.cs:33、467-490 与 RldChemInjectors.cs:319-329'
  - type: 'process'
    text: '受孕判定发生在亲热与指名过夜两处：原本各按 20% 命中，带[排卵中]则直接命中，命中后标记被清除；避孕中、已怀孕、萝莉、熟女（年龄进度满 10 天）不参与判定'
    source: '据 TalentSystem.cs:1998-2000、PatronSystem.cs:2685-2687、2783-2792'
sources:
  - source: '化学制剂成型机'
    detail: '在[[redlight_chem_finisher]]中投入 20ml 精液产出；源码里没有别的获取途径'
    probability: '原料足量且容器干燥即产出（据 RedLightChemFinisher.cs:428-465）'
related:
  - 'redlight_chem_finisher'
  - 'redlight_semen_vial'
  - 'redlight_injector_hymen'
  - 'redlight_injector_rejuvenation'
notes: '标记会一直留在人才身上，直到某次受孕判定真正命中；已处于[排卵中]时再用会被拒绝且药剂不消耗（据 RldChemInjectors.cs:458-472）。怀孕满 10 天生产，产子后母亲进入 3 天泌乳期（据 PatronSystem.cs:2678-2684、2872）。'
---
