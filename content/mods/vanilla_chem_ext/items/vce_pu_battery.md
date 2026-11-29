---
item_id: 'vce_pu_battery'
mod: 'vanilla_chem_ext'
usage:
  - type: 'use'
    text: '当机器的能量电池用: 容量 200 千焦, 放电带宽 10; 电解机、发酵罐这类要装电池的机器都收。'
    source: '据 PuBattery.cs:10-12,71;Electrolyzer.cs:454-473'
  - type: 'drag-target'
    text: '把钚安瓿拖到电池上, 安瓿被消耗, 电池多一支钚、每晚自充 2 千焦; 最多 10 支, 满 10 支时每晚自充 20 千焦。每支还会把电池基础价抬高 40。'
    source: '据 PuBattery.cs:14-16,130-177'
  - type: 'limit'
    text: '初始自充为 0, 不能放充电器里补电, 只能靠钚安瓿; 电量到顶后当晚不再增加。'
    source: '据 PuBattery.cs:72,152-178'
sources:
  - source: '卡特尔小贩'
    detail: '售价 60; 每次来访有 50% 概率带一节。(据 CartelVendor.cs:18-22,141-144)'
related:
  - 'nc.pu_ampoule'
  - 'vce_electrolyzer'
  - 'vce_fermenter'
  - 'nc.reprocessing_notes'
notes: '价格 60, ENERGY_CELL 品类, 占地 1x2; 制造商 eminence; 电量 200 千焦, 贴图按 100、80、60、40、20、10、0 七档电量换图。(据 PuBattery.cs:10-12,28,70-73,180-186)'
---
