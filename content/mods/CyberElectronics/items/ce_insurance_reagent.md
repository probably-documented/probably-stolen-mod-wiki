---
item_id: 'ce_insurance_reagent'
mod: 'CyberElectronics'
title: ''
usage:
  - type: 'craft'
    text: '放进组件强化台的保险剂专用槽；强化失败时把「掉 1 级」改成「维持原级」，每次尝试消耗 1 份，槽里空了会报「保险剂已耗尽」。'
    source: '据 CyberElectronics.decompiled.cs:37347-37364、38104-38121、38250-38256'
  - type: 'use'
    text: '和强化剂可同时放：强化剂把成功率乘 1.25，保险剂只在失败时保底；没有保险剂时失败提示「强化失败（-1）」，有保险剂则显示「等级维持 · 保险剂保护」。'
    source: '据 CyberElectronics.decompiled.cs:37020-37060、37970-37981、38240-38256'
sources:
  - source: '手机维修用品商人'
    detail: '每周 day%7=5（第 5、12、19 天）来访，货单固定带 5 份保险剂，与 5 份强化剂一起送货；这是稳定的整批来源。(据 CyberElectronics.decompiled.cs:90598-90605、80227-80231、91142-91232)'
    probability: '每 7 天 5 份'
related:
  - 'ce_enhancement_reagent'
  - 'ce_component_upgrade_station'
  - 'ce_printer_module_t1'
  - 'ce_printer_module_t4'
notes: '价格 10，占 1×2，普通品质；虽然数据表里 group 写的是 tools，类型被 Catalog.TypeFor 固定成 MATERIAL（据 CyberElectronics.Content.catalog.json:404-406；Catalog.cs:206-209）。组件与打印芯片共用强化台，芯片 T1 到 T4 的失败保底都用它（据 CyberElectronics.decompiled.cs:38870-38960）。'
---
