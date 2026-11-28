---
item_id: 'redlight_injector_rejuvenation'
mod: red_light_district
title: ''
usage:
  - type: 'drag-target'
    text: '拖到已拥有的人才身上注射（人才与药剂都不能是贩子待售存货）：年龄回退 10 天，可跨阶段从熟女退回成女、成女退回少女、少女退回萝莉'
    source: '据 TalentTarget.cs:1346-1358、RldChemInjectors.cs:555-567、TalentData.cs:331-357'
  - type: 'produce'
    text: '在[[redlight_chem_finisher]]里生产：放入装有至少 50ml 精液、未被水打湿的液体容器，配方选本剂后点「产出」，消耗 50ml 精液并当场做一次品质评级；本剂同时带奢侈品标记'
    source: '据 RedLightChemFinisher.cs:33、467-490 与 RldChemInjectors.cs:319-329、156-165'
  - type: 'process'
    text: '实际用途是延长在店期并抬高转售价：年龄每晚 +1 天，熟女满 20 天即死亡，越年轻年龄倍率越高；把熟女拉回年龄进度 10 天以内还能恢复受孕资格'
    source: '据 TalentPrison.cs:4061-4093、TalentTrafficker.cs:1783-1803、PatronSystem.cs:2783-2792'
sources:
  - source: '化学制剂成型机'
    detail: '在[[redlight_chem_finisher]]中投入 50ml 精液产出；源码里没有别的获取途径'
    probability: '原料足量且容器干燥即产出（据 RedLightChemFinisher.cs:428-465）'
related:
  - 'redlight_chem_finisher'
  - 'redlight_semen_vial'
  - 'redlight_injector_ovulation'
  - 'redlight_injector_hymen'
notes: '对萝莉或已毕业（Dead）的人才使用会被拒绝且药剂不消耗；年龄按 0～49 天的总进度回退，不会低于萝莉第 0 天（据 RldChemInjectors.cs:473-488、TalentData.cs:331-357）。价格 200，是五种注射剂里最贵的一支。'
---
