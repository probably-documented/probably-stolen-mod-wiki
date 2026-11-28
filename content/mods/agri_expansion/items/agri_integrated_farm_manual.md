---
item_id: 'agri_integrated_farm_manual'
mod: agri_expansion
title: ''
usage:
  - type: 'read'
    text: '它是集成农场主机手册槽里的说明书：主机检查到槽位空着时会自动补一份，点开这件物品就能读完整篇操作说明，不必另外找书'
    source: '据 AgriFarm.cs:4200-4205;AgriFarmMachine.cs:40-53,95-101'
  - type: 'guide'
    text: '正文按模块分段：先讲修终端与投入设备，再讲种子库、水培种植与终端等级带来的功能，然后讲水资源、电力与仓储，最后讲鼠笼/循环水的养殖区、缺水缺电缺饲料的停机保护，以及埃诺莉的收购与合同'
    source: '据 AgriFarmMachine.cs:56-58'
  - type: 'content'
    text: '几条容易漏的规矩都写在里面：投入的设备会永久并入、取走内部物品与模组再交；Ⅱ级起 6 颗多余种子换 1 片营养片、10 件粪便也换 1 片；养殖区最多 12 个、单区上限 96 格并可按等级扩到 192／384 格'
    source: '据 AgriFarmMachine.cs:56-58'
sources:
  - source: '主机自动配发'
    detail: '主机每次整理槽位时，只要手册槽是空的就生成一本放进去；它是文档类物品，价格 0，不通过商店或任务单独发放（据 AgriFarm.cs:4197-4205;AgriFarmMachine.cs:40-53）'
related:
  - 'agri_integrated_farm'
  - 'agri_animal_filter_tank'
  - 'agri_farm_handbook'
  - 'agri_crop_handbook'
notes: '占格与图标沿用原版便签贴纸，数据里没有尺寸与图标；带重要物品与机械手册标签，说明文字在每次加载时重新生成，随版本更新（据 AgriFarmMachine.cs:42-51）。'
---
