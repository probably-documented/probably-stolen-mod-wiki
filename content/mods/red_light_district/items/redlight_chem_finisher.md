---
item_id: 'redlight_chem_finisher'
mod: red_light_district
title: ''
usage:
  - type: 'machine-layout'
    text: '3×3 的机器类物品，打开机器面板后有一个液体槽和一个产出格；液体槽只收玩家已拥有的液体容器，贩子货架上待售的容器放不进去'
    source: '据 RedLightChemFinisher.cs:132-141、254'
  - type: 'produce'
    text: '点「配置」选配方，再点「产出」：容器里要有足量「红灯区精液」，容器还不能是湿的；配方决定消耗多少——一小瓶精液 2ml，五支注射器分别是空孕催乳剂 5ml、精神恢复剂 6ml、必孕排卵剂 20ml、处女膜修复剂 30ml、永恒焕活剂 50ml'
    source: '据 RedLightChemFinisher.cs:33、428-465、467-490，RldChemInjectors.cs:36-46、319-329'
  - type: 'quality'
    text: '产出物会当场做一次品质评级；机器本身若是贩子待售存货，点「产出」会被拒绝'
    source: '据 RedLightChemFinisher.cs:469-490'
sources:
  - source: '人才贩子补货'
    detail: '玩家还没拥有时，贩子上架一台，标价 100；已拥有一台后当天不再上架（据 TalentTrafficker.cs:898-907）'
related:
  - 'redlight_injector_lactation'
  - 'redlight_injector_mental'
  - 'redlight_injector_ovulation'
  - 'redlight_injector_hymen'
  - 'redlight_injector_rejuvenation'
  - 'redlight_semen_vial'
notes: '配方消耗的是容器里的「红灯区精液」而不是普通液体：容器总容量与精液量都要达到配方要求，且配方一律要求容器干燥（据 RedLightChemFinisher.cs:428-465）。'
---
