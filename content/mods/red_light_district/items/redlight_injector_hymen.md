---
item_id: 'redlight_injector_hymen'
mod: red_light_district
title: ''
usage:
  - type: 'drag-target'
    text: '拖到已拥有的人才身上注射（人才与药剂都不能是贩子待售存货）：人才恢复[处]标签'
    source: '据 TalentTarget.cs:1346-1358、RldChemInjectors.cs:551-554'
  - type: 'produce'
    text: '在[[redlight_chem_finisher]]里生产：放入装有至少 30ml 精液、未被水打湿的液体容器，配方选本剂后点「产出」，消耗 30ml 精液并当场做一次品质评级'
    source: '据 RedLightChemFinisher.cs:33、467-490 与 RldChemInjectors.cs:319-329'
  - type: 'process'
    text: '[处]能抬高售价（结算价 ×2），也是[[rld_kuchikami_yeast]]的前提之一；亲热或接客后会再次破处，需要重复注射'
    source: '据 PatronSystem.cs:3386、1189、KuchikamiWine.cs:664-676、TalentSystem.cs:1992-1996'
sources:
  - source: '化学制剂成型机'
    detail: '在[[redlight_chem_finisher]]中投入 30ml 精液产出；源码里没有别的获取途径'
    probability: '原料足量且容器干燥即产出（据 RedLightChemFinisher.cs:428-465）'
related:
  - 'redlight_chem_finisher'
  - 'redlight_semen_vial'
  - 'rld_kuchikami_yeast'
  - 'redlight_injector_rejuvenation'
notes: '已经是处女也能用，但只是浪费一支；对已死亡人才不生效，纯度判定失败也照样消耗（据 RldChemInjectors.cs:490-534）。'
---
